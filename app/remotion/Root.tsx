import React from "react";
import { Composition } from "remotion";
import { PromoVideo } from "./PromoVideo";

export const RemotionRoot: React.FC = () => {
	return (
		<>
			<Composition
				id="PromoVideo"
				component={PromoVideo}
				durationInFrames={1350} // 45 seconds at 30fps
				fps={30}
				width={1200}
				height={1200}
				defaultProps={{}}
			/>
		</>
	);
};
