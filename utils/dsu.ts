import { Cell, CellEdge } from '@/types';

class DisjointSetUnion {
  private parent: Int32Array;

  constructor(height: number, private width: number) {
    // Initialize each cell to be its own parent (disjoint sets)
    this.parent = Int32Array.from({ length: height * width }, (_, i) => i);
  }

  // Find the root (representative) of the set for a given element
  private find(i: number): number {
    while (this.parent[i] !== i) {
      this.parent[i] = this.parent[this.parent[i]];
      i = this.parent[i];
    }
    return i;
  }

  private getKey({ x, y }: Cell): number {
    return this.find(x * this.width + y);
  }

  // Union of two sets (sets become one)
  unionSet({ cellA, cellB }: CellEdge): void {
    this.parent[this.getKey(cellA)] = this.getKey(cellB);
  }

  // Check if two cells are in the same set
  isInSameSet({ cellA, cellB }: CellEdge): boolean {
    return this.getKey(cellA) === this.getKey(cellB);
  }
}

export default DisjointSetUnion;
