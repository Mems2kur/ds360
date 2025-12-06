"use server";
// import * as tf from "@tensorflow/tfjs-node";

// let model: tf.LayersModel | null = null;

// export async function loadModel(modelPath: string) {
//   if (!model) {
//     model = await tf.loadLayersModel(modelPath);
//   }
//   return model;
// }

// export async function predict(inputData: number[][]) {
//   if (!model) {
//     throw new Error("Model not loaded");
//   }

//   const tensor = tf.tensor2d(inputData);
//   const prediction = model.predict(tensor) as tf.Tensor;
//   const result = await prediction.array();

//   tensor.dispose();
//   prediction.dispose();

//   return result;
// }

// export async function getModelStatus() {
//   return {
//     loaded: model !== null,
//     inputShape: model?.inputs[0].shape,
//     outputShape: model?.outputs[0].shape,
//   };
// }

export async function helloWorld() {
  return "Hello, World!";
}
