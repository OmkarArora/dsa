# Oh is that so? Findings

## JavaScript knick-knacks

Arrays are passed by reference (technically: object reference is passed by value).

```typescript
function mutate(arr: number[]) {
	arr[0] = 999;
}

const original = [1, 2, 3];
mutate(original);

console.log(original); // [999, 2, 3] ❌ changed
```
