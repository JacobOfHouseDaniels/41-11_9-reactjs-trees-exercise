/** BinaryTreeNode: node for a general tree. */

class BinaryTreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }

  depthTraversalLevels() {
    const toVisitQueue = [this];
    const tally = [];
    let traversal = 0;


    while (toVisitQueue.length) {
      const current = [...toVisitQueue];
      toVisitQueue.length = 0;

      for (let child of current) {
        child.left ? toVisitQueue.push(child.left) : tally.push(traversal);
        child.right ? toVisitQueue.push(child.right) : tally.push(traversal);
      }
      traversal++;
    };

    return tally;
  };

  depthTraversalSum() {
    const leftPath = [];
    const rightPath = [];

    const travelInOrder = (startNode, seedPath, collection) => {
      
      const stack = [{ node: startNode, path: seedPath }]

      while (stack.length) {
        const { node, path } = stack.pop();
        if (!node) continue;

        const currentPath = [...path, node.val];

        if (!node.left && !node.right) {
          collection.push(currentPath);
          continue;
        };

        if (node.right) stack.push({ node: node.right, path: currentPath });
        if (node.left) stack.push({ node: node.left, path: currentPath });

      };

    }

    travelInOrder(this.left, [this.val], leftPath);
    console.log('leftPath: ',leftPath)
    travelInOrder(this.right, [this.val], rightPath);
    console.log('rightPath: ',rightPath)

    console.log('combined paths: ', [...leftPath, ...rightPath])
    return [...leftPath, ...rightPath];

  }


  dfsFlatten() {
    const stack = [this];
    const flattened = [];

    while (stack.length) {

      const currentVal = stack.pop();
      flattened.push(currentVal.val);
      if (currentVal.left) {
        flattened.push(currentVal.left)
        stack.push(currentVal.left)
      };
      if (currentVal.right){
        flattened.push(currentVal.right)
        stack.push(currentVal.right)
      };

    };
    return flattened;
  }

  depthTraversalPathing() {
    const toVisitQueue = [this];
    const stack = [];
    let traversal = 1;


    while (toVisitQueue.length) {
      const current = [...toVisitQueue];
      toVisitQueue.length = 0;

      for (let child of current) {
        child.left ? toVisitQueue.push(child.left) : stack.push(traversal);
        child.right ? toVisitQueue.push(child.right) : stack.push(traversal);
      }
      traversal++;
    };

    return stack;
  };


}

class BinaryTree {
  constructor(root = null) {
    this.root = root;
  }

  /** minDepth(): return the minimum depth of the tree -- that is,
   * the length of the shortest path from the root to a leaf. */

  minDepth() {
    if (!this.root) { return 0 };
    return this.root.depthTraversalPathing().reduce((lowest, currentVal) => currentVal < lowest ? lowest = currentVal : lowest);
  }

  /** maxDepth(): return the maximum depth of the tree -- that is,
   * the length of the longest path from the root to a leaf. */

  maxDepth() {
    if (!this.root) { return 0 };
    return this.root.depthTraversalPathing().reduce((highest, currentVal) => currentVal > highest ? currentVal : highest, 0);
  }

  /** maxSum(): return the maximum sum you can obtain by traveling along a path in the tree.
   * The path doesn't need to start at the root, but you can't visit a node more than once. */

  maxSum() {
    const paths = this.root.depthTraversalSum();
    const sums = paths.map(innerArray => innerArray.reduce((acc, val) => acc + val));
    console.log('sums: ', sums)
    return (sums.reduce((acc, val) => val > acc ? val : acc));
  };

  /** nextLarger(lowerBound): return the smallest value in the tree
   * which is larger than lowerBound. Return null if no such value exists. */

  nextLarger(lowerBound) {
    if(!this.root) return null;

    return this.root.dfsFlatten().reduce((acc, currentVal) => {
      if (currentVal > lowerBound) {
        acc && currentVal < acc ? acc = currentVal : acc;
        !acc ? acc = currentVal : null;
      }
      return acc;
    }, null);
  };

  /** Further study!
   * areCousins(node1, node2): determine whether two nodes are cousins
   * (i.e. are at the same level but have different parents. ) */

  areCousins(node1, node2) {

  }

  /** Further study!
   * serialize(tree): serialize the BinaryTree object tree into a string. */

  static serialize() {

  }

  /** Further study!
   * deserialize(stringTree): deserialize stringTree into a BinaryTree object. */

  static deserialize() {

  }

  /** Further study!
   * lowestCommonAncestor(node1, node2): find the lowest common ancestor
   * of two nodes in a binary tree. */

  lowestCommonAncestor(node1, node2) {

  }
}

module.exports = { BinaryTree, BinaryTreeNode };
