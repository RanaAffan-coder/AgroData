// ============================================================
// AgroData - Data Structures Implementation
// Developer: Rana Affan | Registration: FA23-BCS-202
// DevSphere Internship Week 2 - Task 2
// Topic: Data Structures — Arrays & Linked List
// ============================================================

const readline = require('readline');

// ============================================================
// SECTION 1: ARRAY DATA STRUCTURE
// A dynamic array implementation with agricultural context
// ============================================================

class AgricultureArray {
  constructor(name) {
    this.name = name;
    this.data = [];
    this.operationLog = [];
  }

  // Insert element at end — O(1)
  insert(item) {
    this.data.push(item);
    this._log(`INSERT → "${item}" added at index [${this.data.length - 1}]`);
    return this;
  }

  // Insert element at specific index — O(n)
  insertAt(index, item) {
    if (index < 0 || index > this.data.length) {
      this._log(`INSERT_AT FAILED → Index [${index}] out of bounds`);
      return this;
    }
    this.data.splice(index, 0, item);
    this._log(`INSERT_AT → "${item}" inserted at index [${index}]`);
    return this;
  }

  // Delete element by value — O(n)
  delete(item) {
    const index = this.data.indexOf(item);
    if (index === -1) {
      this._log(`DELETE FAILED → "${item}" not found in array`);
      return this;
    }
    this.data.splice(index, 1);
    this._log(`DELETE → "${item}" removed from index [${index}]`);
    return this;
  }

  // Delete element at specific index — O(n)
  deleteAt(index) {
    if (index < 0 || index >= this.data.length) {
      this._log(`DELETE_AT FAILED → Index [${index}] out of bounds`);
      return this;
    }
    const removed = this.data.splice(index, 1)[0];
    this._log(`DELETE_AT → "${removed}" removed from index [${index}]`);
    return this;
  }

  // Linear search — O(n)
  search(item) {
    const index = this.data.indexOf(item);
    if (index === -1) {
      this._log(`SEARCH → "${item}" NOT FOUND in array`);
      return -1;
    }
    this._log(`SEARCH → "${item}" FOUND at index [${index}]`);
    return index;
  }

  // Binary search (requires sorted array) — O(log n)
  binarySearch(item) {
    const sorted = [...this.data].sort();
    let left = 0;
    let right = sorted.length - 1;

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      if (sorted[mid] === item) {
        this._log(`BINARY SEARCH → "${item}" FOUND at sorted index [${mid}]`);
        return mid;
      }
      if (sorted[mid] < item) left = mid + 1;
      else right = mid - 1;
    }

    this._log(`BINARY SEARCH → "${item}" NOT FOUND`);
    return -1;
  }

  // Sort array alphabetically — O(n log n)
  sort() {
    this.data.sort();
    this._log(`SORT → Array sorted alphabetically`);
    return this;
  }

  // Reverse array — O(n)
  reverse() {
    this.data.reverse();
    this._log(`REVERSE → Array order reversed`);
    return this;
  }

  // Returns size of array
  size() {
    return this.data.length;
  }

  // Logs each operation with timestamp for tracking
  _log(message) {
    const timestamp = new Date().toLocaleTimeString();
    this.operationLog.push(`[${timestamp}] ${message}`);
  }

  // Display current array state
  display() {
    if (this.data.length === 0) {
      return '[ EMPTY ]';
    }
    return `[ ${this.data.map((item, i) => `${i}:"${item}"`).join(' | ')} ]`;
  }

  // Display full operation history
  displayLog() {
    return this.operationLog.join('\n  ');
  }
}

// ============================================================
// SECTION 2: LINKED LIST DATA STRUCTURE
// Singly linked list with agricultural inventory context
// ============================================================

// Node class — represents a single element in the linked list
class Node {
  constructor(data) {
    this.data = data;
    this.next = null; // Pointer to next node
  }
}

class LinkedList {
  constructor(name) {
    this.name = name;
    this.head = null;  // Points to first node
    this.size = 0;     // Tracks number of nodes
    this.operationLog = [];
  }

  // Insert at beginning — O(1)
  insertAtHead(data) {
    const newNode = new Node(data);
    newNode.next = this.head;
    this.head = newNode;
    this.size++;
    this._log(`INSERT_HEAD → "${data}" inserted at beginning`);
    return this;
  }

  // Insert at end — O(n)
  insertAtTail(data) {
    const newNode = new Node(data);

    if (!this.head) {
      this.head = newNode;
      this.size++;
      this._log(`INSERT_TAIL → "${data}" inserted (first node)`);
      return this;
    }

    // Traverse to last node
    let current = this.head;
    while (current.next) {
      current = current.next;
    }
    current.next = newNode;
    this.size++;
    this._log(`INSERT_TAIL → "${data}" inserted at end`);
    return this;
  }

  // Insert at specific position — O(n)
  insertAt(position, data) {
    if (position < 0 || position > this.size) {
      this._log(`INSERT_AT FAILED → Position [${position}] out of bounds`);
      return this;
    }

    if (position === 0) return this.insertAtHead(data);

    const newNode = new Node(data);
    let current = this.head;
    let prev = null;
    let index = 0;

    // Traverse to the target position
    while (index < position) {
      prev = current;
      current = current.next;
      index++;
    }

    prev.next = newNode;
    newNode.next = current;
    this.size++;
    this._log(`INSERT_AT → "${data}" inserted at position [${position}]`);
    return this;
  }

  // Delete from beginning — O(1)
  deleteAtHead() {
    if (!this.head) {
      this._log(`DELETE_HEAD FAILED → List is empty`);
      return this;
    }
    const removed = this.head.data;
    this.head = this.head.next;
    this.size--;
    this._log(`DELETE_HEAD → "${removed}" removed from beginning`);
    return this;
  }

  // Delete from end — O(n)
  deleteAtTail() {
    if (!this.head) {
      this._log(`DELETE_TAIL FAILED → List is empty`);
      return this;
    }

    if (!this.head.next) {
      const removed = this.head.data;
      this.head = null;
      this.size--;
      this._log(`DELETE_TAIL → "${removed}" removed (was only node)`);
      return this;
    }

    // Traverse to second-to-last node
    let current = this.head;
    while (current.next.next) {
      current = current.next;
    }

    const removed = current.next.data;
    current.next = null;
    this.size--;
    this._log(`DELETE_TAIL → "${removed}" removed from end`);
    return this;
  }

  // Delete by value — O(n)
  delete(data) {
    if (!this.head) {
      this._log(`DELETE FAILED → List is empty`);
      return this;
    }

    if (this.head.data === data) {
      return this.deleteAtHead();
    }

    let current = this.head;
    let prev = null;

    while (current) {
      if (current.data === data) {
        prev.next = current.next;
        this.size--;
        this._log(`DELETE → "${data}" removed from list`);
        return this;
      }
      prev = current;
      current = current.next;
    }

    this._log(`DELETE FAILED → "${data}" not found in list`);
    return this;
  }

  // Search for a value — O(n)
  search(data) {
    let current = this.head;
    let position = 0;

    while (current) {
      if (current.data === data) {
        this._log(`SEARCH → "${data}" FOUND at position [${position}]`);
        return position;
      }
      current = current.next;
      position++;
    }

    this._log(`SEARCH → "${data}" NOT FOUND in list`);
    return -1;
  }

  // Reverse the linked list — O(n)
  reverse() {
    let prev = null;
    let current = this.head;
    let next = null;

    while (current) {
      next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }

    this.head = prev;
    this._log(`REVERSE → Linked list reversed`);
    return this;
  }

  // Convert list to array for display
  toArray() {
    const result = [];
    let current = this.head;
    while (current) {
      result.push(current.data);
      current = current.next;
    }
    return result;
  }

  // Display linked list as visual chain
  display() {
    if (!this.head) return 'HEAD → [ EMPTY ] → NULL';
    const nodes = this.toArray();
    return `HEAD → ${nodes.map(n => `[ ${n} ]`).join(' → ')} → NULL`;
  }

  // Logs each operation with timestamp
  _log(message) {
    const timestamp = new Date().toLocaleTimeString();
    this.operationLog.push(`[${timestamp}] ${message}`);
  }

  // Display full operation history
  displayLog() {
    return this.operationLog.join('\n  ');
  }
}

// ============================================================
// SECTION 3: CONSOLE UI
// Interactive menu-driven interface
// ============================================================

class ConsoleUI {
  constructor() {
    // Array storing Pakistani crop names
    this.cropArray = new AgricultureArray('Pakistani Crops Array');

    // Linked list storing farm equipment inventory
    this.equipmentList = new LinkedList('Farm Equipment List');

    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    // Preload with sample data
    this._loadSampleData();
  }

  // Loads initial data so demo is ready immediately
  _loadSampleData() {
    // Array sample data
    ['Wheat', 'Rice', 'Cotton', 'Sugarcane', 'Maize'].forEach(crop => {
      this.cropArray.insert(crop);
    });

    // Linked list sample data
    ['Tractor', 'Plough', 'Seed Drill', 'Harvester', 'Water Pump'].forEach(item => {
      this.equipmentList.insertAtTail(item);
    });
  }

  askQuestion(question) {
    return new Promise(resolve => this.rl.question(question, resolve));
  }

  printDivider(char = '═', length = 60) {
    console.log(char.repeat(length));
  }

  printHeader(title) {
    console.clear();
    this.printDivider();
    console.log(`  🌾  AGRODATA — DATA STRUCTURES SYSTEM`);
    console.log(`  📌  ${title}`);
    this.printDivider();
  }

  printMainMenu() {
    console.clear();
    this.printDivider();
    console.log(`       🌾  AgroData — Data Structures System`);
    console.log(`       👨‍💻  Developer: Rana Affan | FA23-BCS-202`);
    this.printDivider();
    console.log('\n  ── ARRAY OPERATIONS ──────────────────────');
    console.log('  1.  📋  View Array');
    console.log('  2.  ➕  Insert into Array');
    console.log('  3.  📍  Insert at Index');
    console.log('  4.  ❌  Delete from Array');
    console.log('  5.  🔍  Linear Search');
    console.log('  6.  🔎  Binary Search');
    console.log('  7.  🔃  Sort Array');
    console.log('  8.  🔄  Reverse Array');
    console.log('\n  ── LINKED LIST OPERATIONS ────────────────');
    console.log('  9.  📋  View Linked List');
    console.log('  10. ⬆️   Insert at Head');
    console.log('  11. ⬇️   Insert at Tail');
    console.log('  12. 📍  Insert at Position');
    console.log('  13. ❌  Delete by Value');
    console.log('  14. 🔝  Delete at Head');
    console.log('  15. 🔚  Delete at Tail');
    console.log('  16. 🔍  Search in List');
    console.log('  17. 🔄  Reverse Linked List');
    console.log('\n  ── ANALYTICS ─────────────────────────────');
    console.log('  18. 📊  View Operation Logs');
    console.log('  19. 📈  View Complexity Analysis');
    console.log('  0.  🚪  Exit');
    this.printDivider();
  }

  // Handles viewing current array state
  async handleViewArray() {
    this.printHeader('ARRAY — Current State');
    console.log(`\n  Name    : ${this.cropArray.name}`);
    console.log(`  Size    : ${this.cropArray.size()} elements`);
    console.log(`\n  ${this.cropArray.display()}\n`);
    await this.askQuestion('  Press Enter to continue...');
  }

  // Handles inserting into array
  async handleArrayInsert() {
    this.printHeader('ARRAY — Insert Element');
    console.log(`\n  Current: ${this.cropArray.display()}\n`);
    const value = await this.askQuestion('  Enter crop name to insert: ');
    this.cropArray.insert(value.trim());
    console.log(`\n  ✅ Done! Updated: ${this.cropArray.display()}\n`);
    await this.askQuestion('  Press Enter to continue...');
  }

  // Handles inserting at specific index
  async handleArrayInsertAt() {
    this.printHeader('ARRAY — Insert at Index');
    console.log(`\n  Current: ${this.cropArray.display()}\n`);
    const index = parseInt(await this.askQuestion('  Enter index: '));
    const value = await this.askQuestion('  Enter crop name: ');
    this.cropArray.insertAt(index, value.trim());
    console.log(`\n  ✅ Done! Updated: ${this.cropArray.display()}\n`);
    await this.askQuestion('  Press Enter to continue...');
  }

  // Handles deleting from array
  async handleArrayDelete() {
    this.printHeader('ARRAY — Delete Element');
    console.log(`\n  Current: ${this.cropArray.display()}\n`);
    const value = await this.askQuestion('  Enter crop name to delete: ');
    this.cropArray.delete(value.trim());
    console.log(`\n  ✅ Done! Updated: ${this.cropArray.display()}\n`);
    await this.askQuestion('  Press Enter to continue...');
  }

  // Handles linear search
  async handleLinearSearch() {
    this.printHeader('ARRAY — Linear Search');
    console.log(`\n  Current: ${this.cropArray.display()}\n`);
    const value = await this.askQuestion('  Enter crop name to search: ');
    const result = this.cropArray.search(value.trim());
    if (result !== -1) {
      console.log(`\n  ✅ "${value}" found at index [${result}]`);
      console.log(`  ⏱️  Time Complexity: O(n) — checked each element\n`);
    } else {
      console.log(`\n  ❌ "${value}" not found in array\n`);
    }
    await this.askQuestion('  Press Enter to continue...');
  }

  // Handles binary search
  async handleBinarySearch() {
    this.printHeader('ARRAY — Binary Search');
    console.log(`\n  Current: ${this.cropArray.display()}`);
    console.log(`  Note: Binary search works on sorted data\n`);
    const value = await this.askQuestion('  Enter crop name to search: ');
    const result = this.cropArray.binarySearch(value.trim());
    if (result !== -1) {
      console.log(`\n  ✅ "${value}" found!`);
      console.log(`  ⏱️  Time Complexity: O(log n) — much faster than linear!\n`);
    } else {
      console.log(`\n  ❌ "${value}" not found\n`);
    }
    await this.askQuestion('  Press Enter to continue...');
  }

  // Handles sorting array
  async handleArraySort() {
    this.printHeader('ARRAY — Sort');
    console.log(`\n  Before: ${this.cropArray.display()}\n`);
    this.cropArray.sort();
    console.log(`  After : ${this.cropArray.display()}`);
    console.log(`\n  ⏱️  Time Complexity: O(n log n)\n`);
    await this.askQuestion('  Press Enter to continue...');
  }

  // Handles reversing array
  async handleArrayReverse() {
    this.printHeader('ARRAY — Reverse');
    console.log(`\n  Before: ${this.cropArray.display()}\n`);
    this.cropArray.reverse();
    console.log(`  After : ${this.cropArray.display()}\n`);
    await this.askQuestion('  Press Enter to continue...');
  }

  // Handles viewing linked list
  async handleViewList() {
    this.printHeader('LINKED LIST — Current State');
    console.log(`\n  Name : ${this.equipmentList.name}`);
    console.log(`  Size : ${this.equipmentList.size} nodes\n`);
    console.log(`  ${this.equipmentList.display()}\n`);
    await this.askQuestion('  Press Enter to continue...');
  }

  // Handles inserting at head of linked list
  async handleListInsertHead() {
    this.printHeader('LINKED LIST — Insert at Head');
    console.log(`\n  Before: ${this.equipmentList.display()}\n`);
    const value = await this.askQuestion('  Enter equipment name: ');
    this.equipmentList.insertAtHead(value.trim());
    console.log(`\n  After : ${this.equipmentList.display()}\n`);
    await this.askQuestion('  Press Enter to continue...');
  }

  // Handles inserting at tail of linked list
  async handleListInsertTail() {
    this.printHeader('LINKED LIST — Insert at Tail');
    console.log(`\n  Before: ${this.equipmentList.display()}\n`);
    const value = await this.askQuestion('  Enter equipment name: ');
    this.equipmentList.insertAtTail(value.trim());
    console.log(`\n  After : ${this.equipmentList.display()}\n`);
    await this.askQuestion('  Press Enter to continue...');
  }

  // Handles inserting at specific position in linked list
  async handleListInsertAt() {
    this.printHeader('LINKED LIST — Insert at Position');
    console.log(`\n  Before: ${this.equipmentList.display()}\n`);
    const pos = parseInt(await this.askQuestion('  Enter position: '));
    const value = await this.askQuestion('  Enter equipment name: ');
    this.equipmentList.insertAt(pos, value.trim());
    console.log(`\n  After : ${this.equipmentList.display()}\n`);
    await this.askQuestion('  Press Enter to continue...');
  }

  // Handles deleting by value from linked list
  async handleListDelete() {
    this.printHeader('LINKED LIST — Delete by Value');
    console.log(`\n  Before: ${this.equipmentList.display()}\n`);
    const value = await this.askQuestion('  Enter equipment name to delete: ');
    this.equipmentList.delete(value.trim());
    console.log(`\n  After : ${this.equipmentList.display()}\n`);
    await this.askQuestion('  Press Enter to continue...');
  }

  // Handles deleting head of linked list
  async handleListDeleteHead() {
    this.printHeader('LINKED LIST — Delete at Head');
    console.log(`\n  Before: ${this.equipmentList.display()}\n`);
    this.equipmentList.deleteAtHead();
    console.log(`  After : ${this.equipmentList.display()}\n`);
    await this.askQuestion('  Press Enter to continue...');
  }

  // Handles deleting tail of linked list
  async handleListDeleteTail() {
    this.printHeader('LINKED LIST — Delete at Tail');
    console.log(`\n  Before: ${this.equipmentList.display()}\n`);
    this.equipmentList.deleteAtTail();
    console.log(`  After : ${this.equipmentList.display()}\n`);
    await this.askQuestion('  Press Enter to continue...');
  }

  // Handles searching in linked list
  async handleListSearch() {
    this.printHeader('LINKED LIST — Search');
    console.log(`\n  Current: ${this.equipmentList.display()}\n`);
    const value = await this.askQuestion('  Enter equipment name to search: ');
    const result = this.equipmentList.search(value.trim());
    if (result !== -1) {
      console.log(`\n  ✅ "${value}" found at position [${result}]`);
      console.log(`  ⏱️  Time Complexity: O(n) — traversed nodes\n`);
    } else {
      console.log(`\n  ❌ "${value}" not found in list\n`);
    }
    await this.askQuestion('  Press Enter to continue...');
  }

  // Handles reversing linked list
  async handleListReverse() {
    this.printHeader('LINKED LIST — Reverse');
    console.log(`\n  Before: ${this.equipmentList.display()}\n`);
    this.equipmentList.reverse();
    console.log(`  After : ${this.equipmentList.display()}\n`);
    await this.askQuestion('  Press Enter to continue...');
  }

  // Shows all operation logs for both structures
  async handleViewLogs() {
    this.printHeader('OPERATION LOGS');
    console.log('\n  ── ARRAY OPERATIONS LOG ──────────────────');
    console.log(`  ${this.cropArray.displayLog() || 'No operations yet'}`);
    console.log('\n  ── LINKED LIST OPERATIONS LOG ────────────');
    console.log(`  ${this.equipmentList.displayLog() || 'No operations yet'}`);
    console.log('');
    await this.askQuestion('  Press Enter to continue...');
  }

  // Shows time and space complexity analysis
  async handleComplexityAnalysis() {
    this.printHeader('COMPLEXITY ANALYSIS');
    console.log(`
  ── ARRAY COMPLEXITY ──────────────────────────────
  Operation         Time        Space
  ─────────────────────────────────────────────────
  Insert at end     O(1)        O(1)
  Insert at index   O(n)        O(1)
  Delete by value   O(n)        O(1)
  Linear Search     O(n)        O(1)
  Binary Search     O(log n)    O(1)
  Sort              O(n log n)  O(1)
  Reverse           O(n)        O(1)
  Access by index   O(1)        O(1)

  ── LINKED LIST COMPLEXITY ────────────────────────
  Operation         Time        Space
  ─────────────────────────────────────────────────
  Insert at Head    O(1)        O(1)
  Insert at Tail    O(n)        O(1)
  Insert at Pos     O(n)        O(1)
  Delete at Head    O(1)        O(1)
  Delete at Tail    O(n)        O(1)
  Delete by Value   O(n)        O(1)
  Search            O(n)        O(1)
  Reverse           O(n)        O(1)

  ── KEY DIFFERENCES ───────────────────────────────
  Arrays    → Fast access by index O(1)
             Slow insert/delete in middle O(n)
             Fixed or dynamic memory

  LinkedList → Fast insert/delete at head O(1)
              Slow access by position O(n)
              Dynamic memory allocation
    `);
    await this.askQuestion('  Press Enter to continue...');
  }

  // Main application loop
  async run() {
    console.clear();
    this.printDivider();
    console.log('  🌾  Welcome to AgroData — Data Structures System');
    console.log('  👨‍💻  Developer: Rana Affan | DevSphere Week 2');
    this.printDivider();
    console.log('\n  Two data structures preloaded:');
    console.log('  📋 Array  → Pakistani Crop Names');
    console.log('  🔗 List   → Farm Equipment Inventory\n');
    await this.askQuestion('  Press Enter to start...');

    let running = true;

    while (running) {
      this.printMainMenu();
      const choice = await this.askQuestion('\n  Enter your choice: ');

      switch (choice.trim()) {
        case '1':  await this.handleViewArray(); break;
        case '2':  await this.handleArrayInsert(); break;
        case '3':  await this.handleArrayInsertAt(); break;
        case '4':  await this.handleArrayDelete(); break;
        case '5':  await this.handleLinearSearch(); break;
        case '6':  await this.handleBinarySearch(); break;
        case '7':  await this.handleArraySort(); break;
        case '8':  await this.handleArrayReverse(); break;
        case '9':  await this.handleViewList(); break;
        case '10': await this.handleListInsertHead(); break;
        case '11': await this.handleListInsertTail(); break;
        case '12': await this.handleListInsertAt(); break;
        case '13': await this.handleListDelete(); break;
        case '14': await this.handleListDeleteHead(); break;
        case '15': await this.handleListDeleteTail(); break;
        case '16': await this.handleListSearch(); break;
        case '17': await this.handleListReverse(); break;
        case '18': await this.handleViewLogs(); break;
        case '19': await this.handleComplexityAnalysis(); break;
        case '0':
          console.log('\n  👋 Thank you for using AgroData. Goodbye!\n');
          this.rl.close();
          running = false;
          break;
        default:
          console.log('\n  ❌ Invalid choice. Enter 0-19.');
          await this.askQuestion('  Press Enter to continue...');
      }
    }
  }
}

// ============================================================
// Entry Point
// ============================================================
const app = new ConsoleUI();
app.run();