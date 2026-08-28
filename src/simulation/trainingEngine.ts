// Local ML Training Curve Simulator
import { Hyperparameters, ModelType, TrainingEpoch, TrainingSimJob } from '../types';

export class LocalTrainingEngine {
  /**
   * Generates realistic, deterministic training epoch metrics curves
   */
  public static generateEpochHistory(
    epochs: number,
    modelType: ModelType,
    hyperparams: Hyperparameters
  ): TrainingEpoch[] {
    const history: TrainingEpoch[] = [];

    // Base parameters dependent on learning rate and batch size
    const lrFactor = Math.min(2.0, Math.max(0.1, hyperparams.learningRate * 100));
    let initialLoss = modelType === 'regression' ? 12.5 : 2.4;
    let initialAcc = modelType === 'regression' ? 0.35 : 0.52;

    for (let e = 1; e <= epochs; e++) {
      const progress = e / epochs;

      // Exponential decay for loss
      const decayRate = 2.5 * lrFactor;
      const noise = (Math.sin(e * 1.5) * 0.04) + (Math.cos(e * 0.7) * 0.02);
      
      const currentLoss = Math.max(0.08, (initialLoss * Math.exp(-decayRate * progress)) + noise);
      const valLoss = Math.max(0.12, currentLoss * (1.08 + Math.sin(e * 0.8) * 0.06));

      // Sigmoidal growth for accuracy
      const accGrowth = 1 / (1 + Math.exp(-4 * (progress - 0.3)));
      const currentAcc = Math.min(0.985, Math.max(0.5, initialAcc + (0.95 - initialAcc) * accGrowth + (noise * 0.2)));
      const valAcc = Math.min(0.97, currentAcc * (0.98 - Math.sin(e * 0.5) * 0.02));

      history.push({
        epoch: e,
        loss: Number(currentLoss.toFixed(4)),
        accuracy: Number(currentAcc.toFixed(4)),
        valLoss: Number(valLoss.toFixed(4)),
        valAccuracy: Number(valAcc.toFixed(4)),
        durationMs: Math.round(180 + Math.random() * 40 + hyperparams.batchSize * 0.5),
      });
    }

    return history;
  }

  /**
   * Initializes a new local simulation training job
   */
  public static createJob(
    modelName: string,
    modelType: ModelType,
    datasetName: string,
    hyperparameters: Hyperparameters
  ): TrainingSimJob {
    const history = this.generateEpochHistory(hyperparameters.epochs, modelType, hyperparameters);
    
    return {
      id: 'train-job-' + Math.random().toString(36).substr(2, 9),
      modelName,
      modelType,
      datasetName,
      hyperparameters,
      currentEpoch: 0,
      totalEpochs: hyperparameters.epochs,
      status: 'idle',
      history,
    };
  }
}
