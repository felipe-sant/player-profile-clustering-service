import ModelService from "./src/services/Model.service";
import PlayerMetricsInput from "./src/types/PlayerMetrics";

async function main() {
    const testInput: PlayerMetricsInput = {
        distance: 8348,
        highIntensityRunning: 554,
        sprintDistance: 134,
        topSpeed: 30.2,
        accelerations: 81,
        decelerations: 78,
        metresPerMinute: 56
    };

    const service = new ModelService()

    const result = await service.predict(testInput)
    console.log(service.interpretResult(result))
}

main()