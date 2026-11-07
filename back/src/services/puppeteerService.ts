import fsp from 'fs/promises'
import puppeteer from 'puppeteer'

export const scanPage = async (
  traceFilename: string,
  screenshotFilename: string,
  url: string
) => {
  let browser = null
  try {
    browser = await puppeteer.launch({
      ignoreHTTPSErrors: true,
      args: ['--disable-dev-shm-usage', '--no-sandbox'],
      headless: 'new'
    })
    const page = await browser.newPage()
    page.setDefaultNavigationTimeout(10000)
    await page.setUserAgent(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/61.0.3163.100 Safari/537.36'
    )
    await page.emulateMediaFeatures([
      { name: 'prefers-color-scheme', value: 'dark' }
    ])
    await page.setViewport({
      width: 1366,
      height: 768,
      deviceScaleFactor: 1
    })
    await page.tracing.start({
      path: traceFilename,
      categories: ['devtools.timeline']
    })
    await page.goto(url)
    await page.screenshot({ path: screenshotFilename })
    await page.tracing.stop()
  } catch (error) {
    throw error
  } finally {
    await browser?.close()
  }
}

export const getPageSizeScore = async (file: string) => {
  const data = await fsp.readFile(file, 'utf8')
  const trace = JSON.parse(data)
  let total = 0
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  trace.traceEvents.forEach((e: any) => {
    if (
      e.name == 'ResourceReceivedData' &&
      e.args &&
      e.args.data &&
      e.args.data.encodedDataLength
    ) {
      total += e.args.data.encodedDataLength
    }
  })
  return Math.round(total / 1024)
}
