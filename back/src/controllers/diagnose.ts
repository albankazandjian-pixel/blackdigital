import { Request, Response } from 'express'
import * as crypto from 'crypto'
import fs from 'fs'
import { Diagnostic } from '../db/models/diagnostic'
import { getEuropeIsoCodes, getGeoLocation } from '../services/geoService'
import { getIP } from '../services/dnsService'
import { getBrightness } from '../services/colorService'
import { getPageSizeScore, scanPage } from '../services/puppeteerService'
import { sequelize } from '../db/models'
import { ApiResponse, WebsiteDiagnostic } from '../types'

export const run = async (
  { body }: Request,
  res: Response<ApiResponse<WebsiteDiagnostic>>
) => {
  type Protocol = 'https:' | 'https:'
  const debug = process.env.DEBUG

  const { protocol, hostname } = new URL(body.url)

  const myUrl = `${protocol}//${hostname}`

  const hash = crypto.createHash('md5').update(myUrl).digest('hex')
  const screenshotFilename = './public/screenshots/' + hash + '.png'
  const traceFilename = './public/traces/' + hash + '.json'
  const cache = debug === '1' ? 0 : 1

  if (
    cache === 0 ||
    !fs.existsSync(screenshotFilename) ||
    !fs.existsSync(traceFilename)
  ) {
    try {
      await scanPage(traceFilename, screenshotFilename, myUrl)
    } catch (error) {
      if (error instanceof Error) {
        return res.status(400).send(error.message)
      } else {
        return res.status(400).send('Unknown server error')
      }
    }
  }

  const [brightness, size, geo] = await Promise.all([
    getBrightness(screenshotFilename),
    getPageSizeScore(traceFilename),
    getGeoLocation(await getIP(myUrl))
  ])

  await Diagnostic.upsert({
    protocol: protocol as Protocol,
    hostname,
    score_color: brightness,
    score_weight: size,
    score_geo: geo
  })

  return res.status(200).json({
    success: true,
    data: {
      hostname: myUrl,
      score: {
        brightness,
        size,
        geo
      }
    }
  })
}

export const fetchWebsites = async (
  req: Request,
  res: Response<ApiResponse<WebsiteDiagnostic[]>>
) => {
  const websites = await sequelize.query(
    `
  SELECT *, score1 + score2 + score3 as total_score FROM (
    SELECT 
      *, 
      CASE WHEN "score_geo" = 'FR' THEN 2 WHEN "score_geo" IN('${getEuropeIsoCodes.join(
        "','"
      )}') THEN 1 ELSE 0 END AS "score1", 
      CASE WHEN "score_weight" < 1000 THEN 2 WHEN "score_weight" < 2000 THEN 1 ELSE 0 END AS "score2", 
      CASE WHEN "score_color" > 80 THEN 2 WHEN "score_color" > 50 THEN 1 ELSE 0 END AS "score3"
    FROM "diagnostics") AS "temp" 
  ORDER BY "total_score" DESC, "score_color" DESC
  LIMIT 25
  `,
    { model: Diagnostic, mapToModel: true }
  )
  return res.status(200).json({
    success: true,
    data: websites.map((w) => ({
      hostname: w.hostname,
      score: {
        brightness: w.score_color,
        size: w.score_weight,
        geo: w.score_geo
      }
    }))
  })
}

export const fetchWebsite = async (
  req: Request,
  res: Response<ApiResponse<WebsiteDiagnostic>>
) => {
  const diagnostic = await Diagnostic.findOne({
    where: { hostname: req.params['hostname'] }
  })
  if (!diagnostic) {
    return res.status(404).send('Diagnostic not found')
  }
  return res.status(200).json({
    success: true,
    data: {
      hostname: diagnostic.hostname,
      score: {
        brightness: diagnostic.score_color,
        size: diagnostic.score_weight,
        geo: diagnostic.score_geo
      }
    }
  })
}
