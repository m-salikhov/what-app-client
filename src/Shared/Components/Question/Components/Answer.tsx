import { ExternalLinkText } from "Shared/Components/UI/ExternalLinkText/ExternalLinkText";
import type { QuestionType } from "Shared/Schemas/TournamentSchema";
import styles from "../question.module.css";

export function Answer({ q }: { q: QuestionType }) {
	let sources = q.source;

	if (sources.length === 1 && sources[0].link.includes("\n")) {
		const linksArr = sources[0].link.split("\n");
		sources = linksArr.map((link, id) => ({ id, link }));
	}

	return (
		<div className={styles.answer}>
			<div className={styles.answerBlock}>
				<p className={styles.answerText}>
					<span>Ответ:</span> {q.answer}
				</p>
			</div>

			{q.alterAnswer && (
				<p>
					<span>Зачёт:</span> {q.alterAnswer}
				</p>
			)}

			{q.comment && (
				<p>
					<span>Комментарий:</span> {q.comment}
				</p>
			)}

			{sources.length === 1 && (
				<div className={styles.answerSource}>
					<p className={styles.answerSourceOne}>
						<span>Источник: </span>{" "}
						{sources[0].link.startsWith("http") ? (
							<ExternalLinkText text={sources[0].link} href={sources[0].link} />
						) : (
							sources[0].link
						)}
					</p>
				</div>
			)}

			{sources.length > 1 && (
				<div className={styles.answerSource}>
					<p className={styles.answerSourceMany}>Источники:</p>
					{sources.map((v, i) => (
						<p key={v.id}>
							<span>{`${++i}`}</span>
							{v.link.startsWith("http") ? (
								<ExternalLinkText text={`${v.link}`} href={v.link} />
							) : (
								v.link
							)}
						</p>
					))}
				</div>
			)}

			<p>
				<span>Автор:</span> {q.author}
			</p>

			{q.answerRatio && (
				<p>
					<span>Взятие:</span> {q.answerRatio}
				</p>
			)}
		</div>
	);
}
