import { incubationBatches } from '@/data/mockIncubation';
import { BatchCard } from '@components/incubation/BatchCard';
interface Batch {
    id: string;
    currentDay: number;
    totalEggs: number;
    incubator: string;
    breed: string;
    alert: boolean;
}

export const IncubationPage = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {incubationBatches.map((batch: Batch) => (
                <BatchCard key={batch.id} batch={batch} />
            ))}

            <button className="border-2 border-dashed rounded-xl h-full min-h-75 ">
                + Start New Batch
            </button>
        </div>
    );
};