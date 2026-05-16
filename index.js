class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

export class Tree {
    constructor(array) {
        this.root = this.#fixandBuildTree(array);
    }

    #removeDuplicates(array) {
        let newArray = [];
        for(let item of array) {
            if(!newArray.includes(item)) newArray.push(item);
        }
        return newArray;
    }

    #fixandBuildTree(array) {
        array = this.#removeDuplicates(array);
        array.sort((a, b) => a - b);
        return this.buildTree(array);
    }

    buildTree(array, start = 0, end = array.length - 1) {        
        if (start > end) return null;

        let mid = start + Math.floor((end - start)/2);
        let rootNode = new Node(array[mid]);

        rootNode.left = this.buildTree(array, start, mid-1);
        rootNode.right = this.buildTree(array, mid+1, end);

        return rootNode;
    }


    includes(value) {
        return this.#bstSearch(this.root, value);
    }

    #bstSearch(root, value) { //[1 2 3]
        if (root === null) return false;
        let current = root;
        if(current.data === value) return true;
        else if(value < current.data) {
            return this.#bstSearch(current.left, value);
        }
        else {
            return this.#bstSearch(current.right, value);
        }
    }


    insert(value) {
        return this.#insert2(this.root, value);
    }
    #insert2(root, value) {
        if(root === null) return new Node(value);

        if(value < root.data) {
            root.left = this.#insert2(root.left, value);
        }
        else {
            root.right = this.#insert2(root.right, value);
        }

        return root; // if not null then same value should be returned
    }


    deleteItem(value, root = this.root) {
        if (root === null) return root;

        if(value < root.data) {
            root.left = this.deleteItem(value, root.left);
        }
        else if(value > root.data) {
            root.right = this.deleteItem(value, root.right);
        }
        else if(value === root.data) {
            if(root.right === null && root.left === null) {
                root = null
            }
            else if (root.right === null) {
                root = root.left
            }
            else if (root.left === null) {
                root = root.right
            }
            else {
                let successor = this.#getSuccessor(root);
                root.data = successor.data;
                root.right = this.deleteItem(root.data, root.right);
            }
        }

        return root;
    }
    #getSuccessor(current) {
        current = current.right;
        while(current.left !== null) {
            current = current.left;
        }
        return current;
    }

    // Level Order for each
    levelOrderForEach(callback) {
        this.#levelOrderTraversal(this.root, callback);
    }
    #levelOrderTraversal(root, callback) {
        let queue = [];
        queue.push(root);
        let front = 0;

        while(front < queue.length){
            let current = queue[front];
            front++;
            callback(current.data);
            if(current.left !== null) queue.push(current.left);
            if(current.right !== null) queue.push(current.right);
        }
    }


    // In order for each
    inOrderForEach(callback) {
        this.#inorderTraversal(this.root, callback)
    }
    #inorderTraversal(root, callback) {
        if(typeof callback !== "function") throw new Error("Please pass in a function");
        if(root === null) return;
        this.#inorderTraversal(root.left, callback);
        callback(root.data);
        this.#inorderTraversal(root.right, callback);
    }

    // Preorder for each
    preOrderForEach(callback) {
        this.#preOrderTraversal(this.root, callback);
    }
    #preOrderTraversal(root, callback) {
        if(typeof callback !== "function") throw new Error("Please pass in a function");
        if(root === null) return;
        callback(root.data);
        this.#preOrderTraversal(root.left, callback);
        this.#preOrderTraversal(root.right, callback);
    }

    // PostOrder for each
    postOrderForEach(callback) {
        this.#postOrderTraversal(this.root, callback);
    }
    #postOrderTraversal(root, callback) {
        if(typeof callback !== "function") throw new Error("Please pass in a function");
        if(root === null) return;
        this.#postOrderTraversal(root.left, callback);
        this.#postOrderTraversal(root.right, callback);
        callback(root.data);
    }


    height(value, root = this.root) {
        if (root === null) return undefined;

        if (value < root.data) {
            return this.height(value, root.left);
        } 
        
        else if (value > root.data) {
            return this.height(value, root.right);
        } 
        
        else {
            return this.#getHeight(root);
        }
    }

    #getHeight(node) {
        if (node === null) return -1;

        let leftHeight = this.#getHeight(node.left);
        let rightHeight = this.#getHeight(node.right);

        return 1 + Math.max(leftHeight, rightHeight);
    }


    depth(value, root = this.root, depth = 0) {
        if(root === null) return undefined;
        if(value === root.data) {
            return depth;
        }
        if(value < root.data) {
            depth++;
            return this.depth(value, root.left, depth);
        }
        else if(value > root.data) {
            depth++;
            return this.depth(value, root.right, depth);
        }
    }


    isBalanced(root = this.root) {
        if(root === null) return true;
        
        return (this.#getBothHeights(root) && 
                this.isBalanced(root.left) && 
                this.isBalanced(root.right)
        );
    }
    #getBothHeights(node) {
        if (node === null) true;

        let leftHeight = this.#getHeight(node.left);
        let rightHeight = this.#getHeight(node.right);

        if(Math.abs(leftHeight - rightHeight) > 1) return false; 
        else return true
    }


    rebalance() {
        let rebalanceArr = [];
        this.#inOrderArrayPush(rebalanceArr);
        this.root = this.#fixandBuildTree(rebalanceArr);
    }
    #inOrderArrayPush(array, root = this.root) {
        if(root === null) return;
        this.#inOrderArrayPush(array, root.left);
        array.push(root.data);
        this.#inOrderArrayPush(array, root.right);
    }
    
}

