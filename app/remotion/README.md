# AlphaSolver Remotion Promotional Video

This directory contains the Remotion video composition for creating promotional videos for AlphaSolver.

## Structure

```
app/remotion/
├── Root.tsx              # Remotion root with composition definitions
├── PromoVideo.tsx        # Main promotional video composition
├── components/           # Reusable Remotion components
│   ├── Logo.tsx
│   ├── AnimatedMetric.tsx
│   └── EquityPath.tsx
├── scenes/              # Individual video scenes
│   ├── OpeningScene.tsx
│   ├── MetricsScene.tsx
│   ├── ChartsScene.tsx
│   ├── InterfaceScene.tsx
│   └── CTAScene.tsx
└── data/                # Sample data for video
    └── sampleData.ts
```

## Video Specifications

- **Duration**: 30 seconds (900 frames at 30fps)
- **Resolution**: 1080x1080 (square format for social media)
- **Frame Rate**: 30fps
- **Format**: MP4 (H.264)

## Scene Breakdown

1. **Opening Scene** (0-5s): AlphaSolver branding with tagline
2. **Metrics Scene** (5-13s): Animated key metrics (pass rate, ROI, expected profit)
3. **Charts Scene** (13-21s): Animated equity paths showing winning/losing scenarios
4. **Interface Scene** (21-26s): Quick glimpse of the app interface
5. **CTA Scene** (26-30s): Final call to action with branding

## Development

### Preview Video

Visit `/remotion-preview` in your browser during development to preview the video using Remotion Player.

### Using Remotion Studio

To use Remotion Studio for advanced editing and preview:

```bash
pnpm remotion:studio
```

This will open Remotion Studio at `http://localhost:3000` where you can:
- Preview the video frame by frame
- Adjust timing and animations
- Export the video

### Render Video Locally

For self-hosted deployments (not Vercel):

```bash
pnpm remotion:render
```

Or use the API endpoint:

```bash
curl -X POST http://localhost:3000/api/render-video \
  -H "Content-Type: application/json" \
  -d '{"compositionId": "PromoVideo"}'
```

## Production Deployment

### Vercel Deployment

For Vercel deployments, use **Remotion Lambda** instead of local rendering:

1. Set up Remotion Lambda: https://www.remotion.dev/docs/lambda
2. Update the render API route to use Lambda
3. Configure Lambda functions in Vercel

### Self-Hosted Deployment

If self-hosting (not on Vercel), you can use local rendering:

1. Ensure FFmpeg is installed on your server
2. Use the `/api/render-video` endpoint
3. The video will be saved to `.remotion/renders/` directory

## Customization

### Changing Video Duration

Edit `app/remotion/Root.tsx`:

```tsx
durationInFrames={900} // Change this value (30fps = 30 seconds)
```

### Modifying Scenes

Each scene is in `app/remotion/scenes/`. Edit the scene components to change:
- Content and text
- Animation timing
- Colors and styling
- Data displayed

### Updating Sample Data

Edit `app/remotion/data/sampleData.ts` to change the simulation results shown in the video.

## Notes

- Remotion components don't have access to CSS variables - use hardcoded colors
- Fonts should be explicitly specified (not CSS variables)
- All animations use Remotion's `interpolate` function for smooth transitions
- The video uses AlphaSolver's design system colors (matching `globals.css`)
