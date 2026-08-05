const { defineConfig } = require('cypress')
const fs = require('fs')
const path = require('path')

module.exports = defineConfig({
  projectId: 'kep2b1',
  video: true,
  videoUploadOnPasses: false,
  screenshotOnRunFailure: true,

  videosFolder: 'cypress/videos',
  screenshotsFolder: 'cypress/screenshots',
  trashAssetsBeforeRuns: true,

  e2e: {
    baseUrl: 'https://www.neubodhi.in',

    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/e2e.js',

    retries: {
      runMode: 1,
      openMode: 0
    },

    defaultCommandTimeout: 20000,
    pageLoadTimeout: 90000,
    requestTimeout: 20000,
    responseTimeout: 60000,

    viewportWidth: 1280,
    viewportHeight: 720,

    setupNodeEvents(on, config) {

      on('after:spec', (spec, results) => {
        if (!results || !results.video) return

        const failures = results.stats.failures

        // If test PASSED → delete ALL videos
        if (failures === 0) {
          try {
            const videoPath = results.video

            // Delete original video
            if (fs.existsSync(videoPath)) {
              fs.unlinkSync(videoPath)
            }

            // Delete compressed video
            const compressedVideo = videoPath.replace('.mp4', '-compressed.mp4')
            if (fs.existsSync(compressedVideo)) {
              fs.unlinkSync(compressedVideo)
            }

            console.log(`Deleted ALL videos for passed spec: ${spec.name}`)
          } catch (err) {
            console.error('Error deleting videos:', err)
          }
        } else {
          console.log(`Keeping video for failed spec: ${spec.name}`)
        }
      })

      return config
    }
  }
})