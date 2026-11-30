/** Site-wide settings for the background video and basic text. */
export const site = {
  name: 'RAED',
  logo: 'RS',
  tagline: ['GAMER', 'STREAMER', 'CONTENT CREATOR'],
  email: 'contact@example.com',

  /**
   * BACKGROUND VIDEO
   * 1) Put your video in:  public/videos/background.mp4
   * 2) (optional) also add public/videos/background.webm for smaller size
   * Set `enabled: false` to use the built-in Los Santos illustration only.
   * The illustration appears if the video is disabled or fails to load.
   */
  background: {
    enabled: true,
    videoMp4: `${import.meta.env.BASE_URL}videos/background.mp4`,
    videoWebm: `${import.meta.env.BASE_URL}videos/background.webm`,
  },
} as const
