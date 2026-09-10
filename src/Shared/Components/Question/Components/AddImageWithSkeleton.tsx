import { useEffect, useRef, useState } from "react";
import styles from "../question.module.css";
import type { QuestionType } from "Shared/Schemas/TournamentSchema";

interface Props {
	src: string;
	addMetadata: QuestionType["addMetadata"];
}

export function AddImageWithSkeleton({ src, addMetadata }: Props) {
	const [loaded, setLoaded] = useState(false);
	const [isError, setIsError] = useState(false);
	const imgRef = useRef<HTMLImageElement>(null);

	// biome-ignore lint/correctness/useExhaustiveDependencies: <нужен сброс при смене src>
	useEffect(() => {
		setIsError(false);
		const img = imgRef.current;
		if (!img) {
			setLoaded(false);
			return;
		}

		// Если изображение уже загружено (из кеша) — сразу ставим loaded
		if (img.complete && img.naturalWidth > 0) {
			setLoaded(true);
		}
	}, [src]);

	if (!addMetadata) {
		return <img src={src} alt="раздаточный материал" style={{ maxWidth: "100%" }} />;
	}

	const { width, height } = addMetadata;

	return (
		<div className={styles.imageContainer} style={{ aspectRatio: `${width} / ${height}` }}>
			{!loaded && <div className={styles.skeleton} />}

			{isError && (
				<>
					<p>Ошибка при загрузке изображения:</p>
					<p>{src}</p>
				</>
			)}

			<img
				src={src}
				ref={imgRef}
				alt="раздаточный материал"
				className={styles.image}
				style={{ display: loaded ? "block" : "none" }}
				onLoad={() => setLoaded(true)}
				onError={(e) => {
					console.error(e);
					setIsError(true);
					setLoaded(true);
				}}
			/>
		</div>
	);
}
