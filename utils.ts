export function swap(input: number[], index1: number, index2: number) {
	const temp = input[index1];
	input[index1] = input[index2];
	input[index2] = temp;

	return input;
}

export function measureTime<TInput, TResult>(
	fn: (input: TInput) => TResult,
	input: TInput
) {
	// Clone if it's an array to avoid mutation side-effects
	const safeInput = Array.isArray(input) ? ([...input] as TInput) : input;
	const start = performance.now();
	const result = fn(safeInput);
	const end = performance.now();

	return {
		result,
		timeMs: Number((end - start).toFixed(5)),
	};
}

export type ArrayType = "random" | "sorted" | "reverse" | "nearly-sorted";

export function generateArray(type: ArrayType, size: number): number[] {
	switch (type) {
		case "random":
			return Array.from({ length: size }, () => Math.random());

		case "sorted":
			return Array.from({ length: size }, (_, i) => i);

		case "reverse":
			return Array.from({ length: size }, (_, i) => size - i);

		case "nearly-sorted": {
			const arr = Array.from({ length: size }, (_, i) => i);
			const swaps = Math.floor(size * 0.05);

			for (let i = 0; i < swaps; i++) {
				const a = Math.floor(Math.random() * size);
				const b = Math.floor(Math.random() * size);
				[arr[a], arr[b]] = [arr[b], arr[a]];
			}
			return arr;
		}
	}
}
