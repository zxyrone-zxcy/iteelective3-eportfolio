import FigureFrame from './FigureFrame.jsx'

const steps = [
  ['Collect', 'Gather historical records where the outcome is known.'],
  ['Clean', 'Fix missing, duplicated, and inconsistent values.'],
  ['Train', 'Fit a model to the prepared data.'],
  ['Evaluate', 'Test it on held-out data and measure the error.'],
  ['Decide', 'Use the prediction to act, then monitor and retrain.'],
]

export default function PipelineFigure({ number = 1 }) {
  return (
    <FigureFrame
      number={number}
      label="predictive-workflow"
      caption="A typical predictive modeling workflow. Each step feeds the next, and results from the last step are used to retrain the model as new data arrives."
    >
      <ol className="pipeline" aria-label="Predictive modeling workflow, five steps">
        {steps.map(([name, text], i) => (
          <li key={name}>
            <span className="pipeline-num" aria-hidden="true">{i + 1}</span>
            <span className="pipeline-name">{name}</span>
            <span className="pipeline-text">{text}</span>
          </li>
        ))}
      </ol>
      <p className="pipeline-loop">
        <span aria-hidden="true">↺</span> Monitor results and feed new data back into step 1.
      </p>
    </FigureFrame>
  )
}
