import { ApiError } from "next/dist/server/api-utils";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  createProduct,
  deleteProduct,
  getProductById,
  listProducts,
  updateProduct,
} from "@/lib/services/product.services";

const id = "3f2b8c1e-9a4d-4e5f-8b6a-1c2d3e4f5a6b";

const repo = vi.hoisted(() => ({
  findAndCount: vi.fn(),
  findOne: vi.fn(),
  create: vi.fn(),
  save: vi.fn(),
  merge: vi.fn(),
  delete: vi.fn(),
}));

const getDbMock = vi.hoisted(() =>
  vi.fn(async () => ({
    getRepository: vi.fn(() => repo),
  })),
);

vi.mock("@/lib/db/getDB", () => ({ getDb: getDbMock }));

describe("product services", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    repo.create.mockImplementation((input) => ({ id, ...input }));
    repo.save.mockImplementation(async (entity) => entity);
    repo.merge.mockImplementation((target, input) =>
      Object.assign(target, input),
    );
  });

  it("lists products with inventoryLevels relation", async () => {
    const rows = [{ id, shopifyProductId: "1", shopifyVariantId: "2" }];
    repo.findAndCount.mockResolvedValue([rows, 1]);

    await expect(listProducts({ limit: 10, offset: 0 })).resolves.toEqual({
      data: rows,
      total: 1,
      limit: 10,
      offset: 0,
    });
    expect(repo.findAndCount).toHaveBeenCalledWith({
      order: { createdAt: "DESC", id: "DESC" },
      relations: { inventoryLevels: true },
      skip: 0,
      take: 10,
    });
  });

  it("returns a product by id", async () => {
    const row = { id, shopifyProductId: "1", shopifyVariantId: "2" };
    repo.findOne.mockResolvedValue(row);

    await expect(getProductById(id)).resolves.toEqual(row);
    expect(repo.findOne).toHaveBeenCalledWith({ where: { id } });
  });

  it("throws 404 when a product is missing", async () => {
    repo.findOne.mockResolvedValue(null);

    await expect(getProductById(id)).rejects.toMatchObject({
      statusCode: 404,
      message: "Product not found",
    });
  });

  it("creates a product with shopifyInventoryItemId", async () => {
    const input = {
      shopifyProductId: "1",
      shopifyVariantId: "2",
      shopifyInventoryItemId: "3",
    };

    await expect(createProduct(input)).resolves.toMatchObject({
      id,
      shopifyProductId: "1",
      shopifyVariantId: "2",
      shopifyInventoryItemId: "3",
    });
    expect(repo.create).toHaveBeenCalledWith(input);
    expect(repo.save).toHaveBeenCalledOnce();
  });

  it("updates a product including shopifyInventoryItemId", async () => {
    const existing = {
      id,
      shopifyProductId: "1",
      shopifyVariantId: "2",
      shopifyInventoryItemId: null,
    };
    repo.findOne.mockResolvedValue(existing);

    await expect(
      updateProduct(id, { shopifyInventoryItemId: "99" }),
    ).resolves.toMatchObject({
      id,
      shopifyInventoryItemId: "99",
    });
    expect(repo.merge).toHaveBeenCalledWith(existing, {
      shopifyInventoryItemId: "99",
    });
  });

  it("throws 404 when updating a missing product", async () => {
    repo.findOne.mockResolvedValue(null);

    await expect(
      updateProduct(id, { shopifyInventoryItemId: "99" }),
    ).rejects.toBeInstanceOf(ApiError);
  });

  it("deletes a product", async () => {
    repo.delete.mockResolvedValue({ affected: 1 });

    await expect(deleteProduct(id)).resolves.toBeUndefined();
    expect(repo.delete).toHaveBeenCalledWith(id);
  });

  it("throws 404 when deleting a missing product", async () => {
    repo.delete.mockResolvedValue({ affected: 0 });

    await expect(deleteProduct(id)).rejects.toMatchObject({
      statusCode: 404,
      message: "Product not found",
    });
  });
});
