import styles from "./AmbientScene.module.css";

const fallbackNodes = [
  { className: styles.fallbackDatabase },
  { className: styles.fallbackInterface },
  { className: styles.fallbackRag },
  { className: styles.fallbackResearch },
  { className: styles.fallbackBlockchain },
];

export function SceneFallback() {
  return (
    <div className={styles.fallbackScene} aria-hidden="true">
      <span className={styles.fallbackPipeline} />
      <span className={styles.fallbackBranchOne} />
      <span className={styles.fallbackBranchTwo} />
      {fallbackNodes.map((node, index) => (
        <span
          className={`${styles.fallbackNode} ${node.className}`}
          key={index}
        />
      ))}
    </div>
  );
}
