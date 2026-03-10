// Replacer: bruges af JSON.stringify
function replacer(key, value) {
  if (typeof value === "number" && Number.isNaN(value)) {
    return { __type: "NaN" };
  }

  if (typeof value === "undefined") {
    return { __type: "Undefined" };
  }

  if (typeof value === "function") {
    return { __type: "Function", value: value.toString() };
  }

  if (typeof value === "bigint") {
    return { __type: "BigInt", value: value.toString() };
  }

  return value;
}

// Reviver: bruges af JSON.parse
function reviver(key, value) {
  if (value && value.__type === "NaN") {
    return NaN;
  }

  if (value && value.__type === "Undefined") {
    return undefined;
  }

  if (value && value.__type === "Function") {
    return eval("(" + value.value + ")");
  }

  if (value && value.__type === "BigInt") {
    return BigInt(value.value);
  }

  return value;
}

// Test objekt med værdier JSON normalt ikke kan håndtere
const obj = {
  a: NaN,
  b: undefined,
  c: function (x) {
    return x * 2;
  },
  d: 12345678901234567890n,
};

// Konverter objekt til JSON
const jsonString = JSON.stringify(obj, replacer, 2);
console.log("JSON string:");
console.log(jsonString);

// Konverter JSON tilbage til objekt
const parsedObj = JSON.parse(jsonString, reviver);
console.log("\nParsed object:");
console.log(parsedObj);

// Test at function virker
console.log("\nFunction test:", parsedObj.c(5));
