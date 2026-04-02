/** TreeNode: node for a general tree. */

class TreeNode {
  constructor(val, children = []) {
    this.val = val;
    this.children = children;
  }

  dfsFlatten(){
    
    const stack = [this];
    const flattened = [];
    while(stack.length){

      const current = stack.pop();
      flattened.push(current);
      stack.push(...current.children);

    }
    return flattened;
  }
}

class Tree {
  constructor(root = null) {
    this.root = root;
  }

  /** sumValues(): add up all of the values in the tree. */

  sumValues() {
    if(!this.root){return 0};
    const flatten = this.root.dfsFlatten();
    return flatten.reduce((total, { val })=> total + val, 0);
  }

  /** countEvens(): count all of the nodes in the tree with even values. */

  countEvens() {
    if(!this.root){return 0};
    return this.root.dfsFlatten().reduce((total, { val })=> val % 2 ? total + 0 : total + 1, 0);
  }

  /** numGreater(lowerBound): return a count of the number of nodes
   * whose value is greater than lowerBound. */

  numGreater(lowerBound) {
    if(!this.root){return 0};
    return this.root.dfsFlatten().reduce((total, { val })=> val > lowerBound ? total + 1 : total + 0, 0);
  }
}

module.exports = { Tree, TreeNode };
