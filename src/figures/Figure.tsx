import type { ReactNode } from "react";
import type { FigureId } from "../content";
import "./figures.css";

/**
 * Line diagrams for the projects that have no screen to photograph.
 * They are plain HTML, so they take the font of the page around them and
 * stack into a column on narrow screens.
 *
 * Colours come from four custom properties the page sets:
 *   --fig-ink, --fig-muted, --fig-line, --fig-accent
 */

function Step({ title, note, accent }: { title: string; note?: string; accent?: boolean }) {
  return (
    <li className={accent ? "fig-step fig-step--accent" : "fig-step"}>
      <span className="fig-step__title">{title}</span>
      {note && <span className="fig-step__note">{note}</span>}
    </li>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="fig-row">
      <p className="fig-row__label">{label}</p>
      <ol className="fig-flow">{children}</ol>
    </div>
  );
}

function RagFigure() {
  return (
    <div className="fig fig--rag">
      <Row label="Indexing">
        <Step title="Documents" note="plain text files" />
        <Step title="Chunks" note="one per paragraph" />
        <Step title="Embeddings" note="Gemini, 768 dimensions" />
        <Step title="Qdrant" note="cosine similarity" accent />
      </Row>
      <Row label="Query">
        <Step title="Question" />
        <li className="fig-step fig-step--split">
          <span className="fig-branch">
            <span className="fig-step__title">Vector search</span>
            <span className="fig-step__note">meaning, top 10</span>
          </span>
          <span className="fig-branch">
            <span className="fig-step__title">BM25</span>
            <span className="fig-step__note">keywords, top 10</span>
          </span>
        </li>
        <Step title="Rank fusion" note="1 / (60 + rank)" accent />
        <Step title="Top 3 passages" />
        <Step title="Answer" note="with citations" />
      </Row>
    </div>
  );
}

function AgentFigure() {
  return (
    <div className="fig fig--agent">
      <Row label="One question">
        <Step title="Question" />
        <Step title="Model" note="Gemini decides: answer, or call a tool" accent />
        <li className="fig-step fig-step--split">
          <span className="fig-branch">
            <span className="fig-step__title">getMenu, getStock</span>
            <span className="fig-step__note">typed with Zod</span>
          </span>
          <span className="fig-branch">
            <span className="fig-step__title">webSearch</span>
            <span className="fig-step__note">Tavily, with source links</span>
          </span>
        </li>
        <Step title="Answer" note="cites its sources" />
      </Row>
      <p className="fig-loop">
        <span aria-hidden="true">↺</span> Tool results go back to the model, which may call
        another tool before it answers.
      </p>
    </div>
  );
}

export function Figure({ id }: { id: FigureId }) {
  return id === "rag" ? <RagFigure /> : <AgentFigure />;
}
