import axios from "axios";
import { defineStore } from "pinia";

// Helper function to convert an object into a query string (e.g., {a:1, b:2} → "?a=1&b=2")
function CreateQuery(Obj) {
  let queryString = Object.keys(Obj)
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(Obj[key])}`)
    .join("&");
  return "?" + queryString;
}

// Define a Pinia store called "data"
export const useDataStore = defineStore("data", {
  // ---------- STATE ----------
  state: () => {
    return {
      categories: [], // Stores question categories
      questions: [], // Stores fetched questions
      currentIndex: 0, // Current index of active question
      questionsTotalCount: 0, // Total number of questions (main)
      currentPage: 1, // Current pagination page for questions
      currentSet: 1, // Current question set
      reserves: [], // Stores reserve questions
      currentReserveIndex: 0, // Current index in reserves
      questionsReserveCount: 0, // Total number of reserve questions
      currentReservePage: 1, // Pagination page for reserves
      currentReserveSet: 1, // Current reserve set
      currentUser: "", // Logged in user info/identifier
      // Column definitions for questions table
      columns: [
        { value: true, label: "UUID", db: "uuid" },
        { value: true, label: "Question", db: "question" },
        { value: true, label: "Answer", db: "answer" },
        { value: true, label: "Choice One", db: "choiceOne" },
        { value: true, label: "Choice Two", db: "choiceTwo" },
        { value: true, label: "Choice Three", db: "choiceThree" },
        { value: true, label: "Level", db: "level" },
        { value: true, label: "Subject", db: "subject" },
      ],
      // Predefined levels (licenses/exams)
      levels: ["CPL", "CPL(H)", "ATPL", "ATPL(H)"],
      // Predefined subjects (aviation subjects)
      subjects: [
        "airlaw",
        "agk",
        "fpp",
        "nav",
        "hp",
        "icomm",
        "met",
        "ops",
        "pof",
        "vcom",
      ],
    };
  },

  // ---------- GETTERS ----------
  getters: {
    // Returns a list of options for a given category
    // Places the item matching 'id' at the beginning of the array
    getOptionArray: (state) => {
      return (category, id) => {
        let options = [];
        state.$state[category].forEach((element) => {
          if (id === element.ID)
            options.unshift({
              label: element.longname,
              value: element,
            });
          else
            options.push({
              label: element.longname,
              value: element,
            });
        });
        return options;
      };
    },
  },

  // ---------- ACTIONS ----------
  actions: {
    // Remove a question by index
    removeQuestion(index) {
      if (index >= 0 && index < this.questions.length) {
        this.questions.splice(index, 1);
      }
    },

    // Fetch categories from backend and update state
    async getCategories() {
      const res = await axios.get("/question/categories");
      this.categories = res.data;

      // Dynamically add categories as new columns if only default 8 exist
      if (this.columns.length === 8) {
        this.categories.forEach((element) =>
          this.columns.push({ value: true, label: element, db: element })
        );
      }
    },

    // Get total count of questions (main or reserve table depending on Obj.table)
    async getQuestionsCount(Obj) {
      const res = await axios.get("/questions/count" + CreateQuery(Obj));
      if (Obj.table === "questions") this.questionsTotalCount = res.data.count;
      else this.questionsReserveCount = res.data.count;
    },

    // Login user
    async login(obj) {
      const res = await axios.post("/login", obj);
      return res.data.result;
    },

    // Move a question (possibly between sets/categories)
    async moveQuestion(obj) {
      const res = await axios.patch("/move", obj);
      return res;
    },

    // Fetch data for a given type (categories, reserves, etc.)
    async getData(req_type) {
      try {
        const res = await axios.get("/categorys", {
          params: { type: req_type },
        });
        // Patch store dynamically based on type
        this.$patch({
          [req_type]: res.data,
        });
      } catch (error) {
        console.log(error);
      }
    },

    // Fetch paginated list of questions
    async getQuestions(page) {
      const res = await axios.get("/questions" + CreateQuery(page));
      this.questions = res.data;
    },

    // Add new minor data (e.g., category, subject)
    async postMinorData(type, url, postMinorData) {
      try {
        let res = await axios.get(url + CreateQuery(postMinorData));
        postMinorData.ID = res.data.insertId;

        // Push new item into correct array in state
        this.$state[type].push(postMinorData);
      } catch (error) {
        console.log(error);
        return {
          err: error,
        };
      }
    },

    // Edit existing minor data (updates state after successful request)
    async editMinorData(url, type, editData, index) {
      try {
        let res = await axios.patch(url + CreateQuery(editData));
        if (res.data.affectedRows == 1) {
          this.$state[type][index].longname = editData.longname;
          this.$state[type][index].shortname = editData.shortname;
        }
      } catch (error) {
        console.log(error);
        return {
          err: error,
        };
      }
    },

    // Edit an existing question
    async editQuestion(editData) {
      try {
        let res = await axios.patch("/question/put", editData);
        return res;
      } catch (error) {
        return error;
      }
    },

    // Create a new question
    async createQuestion(question) {
      try {
        let res = await axios.put("/question", question);
        return res.data.result;
      } catch (error) {
        return error;
      }
    },

    // Modify (add/update) a category
    async modifyCategory(data) {
      try {
        let res = await axios.post("question/categories", data);
        return res;
      } catch (error) {
        return error;
      }
    },
  },
});
