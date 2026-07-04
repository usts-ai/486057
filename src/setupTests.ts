import "@testing-library/jest-dom";

jest.mock("framer-motion", () => {
  const mockReact = require("react");

  const motionProxy = new Proxy(
    {},
    {
      get: (_target, prop: string) =>
        mockReact.forwardRef(({ children, ...props }: Record<string, unknown>, ref: unknown) => {
          const {
            initial,
            animate,
            exit,
            transition,
            whileHover,
            whileTap,
            style,
            ...rest
          } = props;
          return mockReact.createElement(prop, { ...rest, ref }, children);
        }),
    }
  );

  return {
    motion: motionProxy,
    AnimatePresence: ({ children }: { children?: unknown }) =>
      mockReact.createElement(mockReact.Fragment, null, children),
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => 0,
    useInView: () => true,
  };
});
