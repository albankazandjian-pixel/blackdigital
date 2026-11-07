import { getAverageColor } from 'fast-average-color-node'

export const getBrightness = async (screenshotFilename: string) => {
  const [red, green, blue] = (await getAverageColor(screenshotFilename)).value
  return Math.round(100 - (red + green + blue) / 3 / 2.55)
}
