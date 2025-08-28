const toDoList = {
  tasks: [],

  addTask: function(task) {
    this.tasks.push(task);
    console.log(`Vazifa qo'shildi: "${task}"`);
  },

  removeTask: function(id) {
    if (id >= 0 && id < this.tasks.length) {
      const removed = this.tasks.splice(id, 1);
      console.log(`Vazifa o'chirildi: "${removed[0]}"`);
    } else {
      console.log(`Xatolik: ${id}-indeksdagi vazifa mavjud emas.`);
    }
  },

  printTasks: function() {
    if (this.tasks.length === 0) {
      console.log("Vazifalar ro'yxati bo'sh.");
    } else {
      console.log("Vazifalar ro'yxati:");
      this.tasks.forEach((task, index) => {
        console.log(`${index}: ${task}`);
      });
    }
  }
};
toDoList.addTask("Mashq qilish");
toDoList.addTask("Suv ichish");
toDoList.printTasks();

toDoList.removeTask(0);
toDoList.printTasks();


  