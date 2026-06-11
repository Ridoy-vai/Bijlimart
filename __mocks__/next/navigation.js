module.exports = {
  useParams: jest.fn(() => ({ id: "test-id" })),
  useRouter: jest.fn(() => ({
    push: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
  })),
};
