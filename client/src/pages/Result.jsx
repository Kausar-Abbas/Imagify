import React, { useState } from "react";
import { assets } from "../assets/assets";
import { motion, AnimatePresence } from "motion/react";

const Result = () => {
  const [image, setImage] = useState(assets.sample_img_1);
  const [isImageLoaded, setIsImageLoaded] = useState(true);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!input.trim() || loading) return;

    setLoading(true);

    try {
      // Temporary simulation of image generation
      await new Promise((resolve) => setTimeout(resolve, 3000));

      setImage(assets.sample_img_2);
      setIsImageLoaded(true);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="flex flex-col min-h-[90vh] justify-center items-center"
      onSubmit={onSubmitHandler}
    >
      <div>
        <div className="relative">
          <motion.img
            key={image}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            src={image}
            alt=""
            className="max-w-sm rounded"
          />

          <motion.span
            initial={{ width: "0%" }}
            animate={{ width: loading ? "100%" : "0%" }}
            transition={{ duration: loading ? 3 : 0 }}
            className="absolute bottom-0 left-0 h-1 bg-blue-500"
          />
        </div>

        <AnimatePresence>
          {loading && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.4, 1, 0.4] }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
              }}
              className="mt-2 text-center"
            >
              Loading.....
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence mode="wait">
        {!isImageLoaded && !loading && (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex w-full max-w-xl bg-neutral-500 text-white text-sm p-0.5 mt-10 rounded-full"
          >
            <input
              type="text"
              placeholder="Describe what you want to generate"
              className="flex-1 bg-transparent outline-none ml-8 max-sm:w-20"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="bg-zinc-900 px-10 sm:px-16 py-3 rounded-full"
            >
              Generate
            </motion.button>
          </motion.div>
        )}

        {isImageLoaded && !loading && (
          <motion.div
            key="actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex gap-2 flex-wrap justify-center text-white text-sm p-0.5 mt-10 rounded-full"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsImageLoaded(false)}
              className="bg-transparent border border-zinc-900 text-black px-8 py-3 rounded-full cursor-pointer"
            >
              Generate Another
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={image}
              download
              className="bg-zinc-900 px-10 py-3 rounded-full cursor-pointer"
            >
              Download
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.form>
  );
};

export default Result;