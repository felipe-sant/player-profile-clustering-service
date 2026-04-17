import * as ort from 'onnxruntime-node'
import PlayerMetricsInput from "../types/PlayerMetrics";
import ModelResult from '../types/ModelResult';

class ModelService {
    private modelPath: string = "./model/player-profile-clustering.onnx"

    private clusterNames: string[] = [
        'Explosivo',
        'Resistente',
        'Moderado',
        'Baixo Volume'
    ]

    public async predict(playerMetrics: PlayerMetricsInput): Promise<ModelResult> {
        const session = await ort.InferenceSession.create(this.modelPath);

        const input = new Float32Array([
            playerMetrics.distance,
            playerMetrics.highIntensityRunning,
            playerMetrics.sprintDistance,
            playerMetrics.topSpeed,
            playerMetrics.accelerations,
            playerMetrics.decelerations,
            playerMetrics.metresPerMinute
        ]);

        const tensor = new ort.Tensor('float32', input, [1, 7]);

        const results = await session.run({ float_input: tensor });

        return {
            label: results.label as ort.Tensor,
            scores: results.scores as ort.Tensor
        };
    }

    public interpretResult(result: ModelResult) {
        const clusterIndex = Number((result.label.data as BigInt64Array)[0]);
        const scores = Array.from(result.scores.data as Float32Array);

        return {
            clusterIndex,
            clusterName: this.clusterNames[clusterIndex],
            distances: scores
        };
    }
}

export default ModelService;