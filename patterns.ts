// https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa

// !! NOTE - console.log adds a new line by default, to control the spacing yourself, use process.stdout.write

export default function patterns() {
	pattern1(5);
	printSpacers();

	pattern2(5);
	printSpacers();

	pattern3(5);
	printSpacers();

	pattern4(5);
	printSpacers();

	pattern5(5);
	printSpacers();

	pattern6(5);
	printSpacers();

	pattern7(5);
	printSpacers();

	pattern8(5);
}

function printSpacers() {
	process.stdout.write("\n");
}

function pattern1(n: number) {
	for (let i = 0; i < n; i++) {
		let str = "";
		for (let j = 0; j < n; j++) {
			str += "*";
		}
		process.stdout.write(str);
		process.stdout.write("\n");
	}
}

function pattern2(n: number) {
	for (let i = 0; i < n; i++) {
		let str = "";
		for (let j = 0; j <= i; j++) {
			str += "*";
		}
		process.stdout.write(str);
		process.stdout.write("\n");
	}
}

function pattern3(n: number) {
	for (let i = 1; i <= n; i++) {
		let str = "";
		for (let j = 1; j <= i; j++) {
			str += j;
		}
		process.stdout.write(str);
		process.stdout.write("\n");
	}
}

function pattern4(n: number) {
	for (let i = 1; i <= n; i++) {
		let str = "";
		for (let j = 1; j <= i; j++) {
			str += i;
		}
		process.stdout.write(str);
		process.stdout.write("\n");
	}
}

function pattern5(n: number) {
	for (let i = n; i > 0; i--) {
		let str = "";
		for (let j = 1; j <= i; j++) {
			str += "*";
		}
		process.stdout.write(str);
		process.stdout.write("\n");
	}
}

function pattern6(n: number) {
	for (let i = n; i > 0; i--) {
		let str = "";
		for (let j = 1; j <= i; j++) {
			str += j;
		}
		process.stdout.write(str);
		process.stdout.write("\n");
	}
}

function pattern7(n: number) {
	for (let i = 0; i < n; i++) {
		let str = "";
		for (let j = 0; j < n - i - 1; j++) {
			str += " ";
		}

		// 2i+1
		for (let j = 0; j < 2 * i + 1; j++) {
			str += "*";
		}

		for (let j = 0; j < n - i - 1; j++) {
			str += " ";
		}

		process.stdout.write(str);
		process.stdout.write("\n");
	}
}

function pattern8(n: number) {
	for (let i = 0; i < n; i++) {
		let str = "";
		for (let j = 0; j < i; j++) {
			str += " ";
		}

		// 2n - (2i+1)
		for (let j = 0; j < 2 * n - (2 * i + 1); j++) {
			str += "*";
		}

		for (let j = 0; j < i; j++) {
			str += " ";
		}

		process.stdout.write(str);
		process.stdout.write("\n");
	}
}
