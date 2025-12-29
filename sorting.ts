import { generateArray, measureTime, swap } from "./utils";

export function runSortingAlgos() {
	const sortedInput = generateArray("sorted", 10000);
	const randomInput = generateArray("random", 10000);

	const input = [13, 24, 20, 52, 46, 9];

	const fnsToRun = [selectionSort, bubbleSort, insertionSort, mergeSort];
	const dataset = [
		{ input: randomInput, type: "random" },
		{ input: sortedInput, type: "sorted" },
	];

	fnsToRun.forEach((fn) => {
		dataset.forEach((data) => {
			const { timeMs } = measureTime(fn, data.input);
			console.log(
				`Sorting time using ${fn.name} for ${data.type} data:`,
				timeMs
			);
		});
	});
}

export function selectionSort(input: number[]) {
	const n = input.length;

	for (let i = 0; i <= n - 2; i++) {
		let smallestIndex = i;
		for (let j = i; j <= n - 1; j++) {
			if (input[j] < input[smallestIndex]) {
				smallestIndex = j;
			}
		}
		input = swap(input, i, smallestIndex);
	}

	return input;
}

export function bubbleSort(input: number[]) {
	const n = input.length;

	let didSwap = false;

	// console.log([...input]);

	for (let i = n - 1; i >= 0; i--) {
		for (let j = 0; j <= i - 1; j++) {
			if (input[j + 1] < input[j]) {
				swap(input, j, j + 1);

				didSwap = true;
			}
		}

		// escape early is no swaps had to be performed - O(n)
		if (!didSwap) {
			return input;
		}
		// console.log([...input]);
	}

	return input;
}

export function insertionSort(input: number[]) {
	const n = input.length;

	for (let i = 0; i <= n - 1; i++) {
		let j = i;

		while (j > 0 && input[j - 1] > input[j]) {
			// console.log([...input]);
			swap(input, j, j - 1);
			j--;
		}

		// console.log([...input]);
	}

	return input;
}

export function mergeSort(input: number[]) {
	return mergeSortCore(input, 0, input.length - 1);
}

export function mergeSortCore(input: number[], low: number, high: number) {
	// [3,2,4,1,3]
	// [3,2,4] [1,3]

	// Step 3: STOPPING CONDITION FOR RECURSION - The Base Case
	// Base Case - When your array has single element

	if (low >= high) {
		return; // no further diviions
	}

	// Step 1: DIVIDE into 2

	let mid = Math.floor((low + high) / 2);

	// console.log({
	// 	left: { start: low, end: mid },
	// 	right: { start: mid + 1, end: high },
	// });
	mergeSortCore(input, low, mid);

	mergeSortCore(input, mid + 1, high);

	// Step 2: MERGE the two portions

	merge(input, low, mid, high);

	return input;
}

function merge(input: number[], low: number, mid: number, high: number) {
	let left = low;
	let right = mid + 1;

	const temp = [];

	while (left <= mid && right <= high) {
		if (input[left] <= input[right]) {
			temp.push(input[left]);
			left++;
		} else {
			temp.push(input[right]);
			right++;
		}
	}

	// The above loop breaks due to either of the conditions, so we need to push the remaining ones

	while (left <= mid) {
		temp.push(input[left]);
		left++;
	}

	while (right <= high) {
		temp.push(input[right]);
		right++;
	}

	// Update the original Input

	for (let i = low; i <= high; i++) {
		input[i] = temp[i - low];
	}
}
