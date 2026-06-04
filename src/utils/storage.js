/**
 * LS Instructor Pool Verification Web App - Storage & Utilities
 * Provides local storage CRUD operations and CSV/JSON export/import.
 */

import { mockInstructors } from "../data/mockData.js";

/**
 * Retrieve all instructors from Local Storage.
 * Initialized with mock data if storage is empty.
 * @returns {Array} List of instructors
 */
export function getInstructors() {
  if (typeof window === "undefined" || !window.localStorage) {
    return mockInstructors;
  }
  
  const stored = localStorage.getItem("ls_instructors");
  if (!stored) {
    // Initialize local storage with mockData
    localStorage.setItem("ls_instructors", JSON.stringify(mockInstructors));
    return mockInstructors;
  }
  
  try {
    return JSON.parse(stored);
  } catch (error) {
    console.error("Failed to parse instructors from localStorage, reverting to mock data", error);
    return mockInstructors;
  }
}

/**
 * Retrieve a single instructor by their unique ID.
 * @param {string} id - The instructor ID
 * @returns {Object|null} The instructor object or null if not found
 */
export function getInstructorById(id) {
  const instructors = getInstructors();
  return instructors.find(inst => inst.id === id) || null;
}

/**
 * Add a new instructor to the pool.
 * Calculates average rating if a lecture history is provided.
 * @param {Object} instructor - Instructor details
 * @returns {Object} The newly created instructor object
 */
export function addInstructor(instructor) {
  const instructors = getInstructors();
  
  const history = Array.isArray(instructor.lectureHistory) ? instructor.lectureHistory : [];
  let avgScore = 0.0;
  if (history.length > 0) {
    const total = history.reduce((sum, lec) => sum + (lec.rating || 0), 0);
    avgScore = parseFloat((total / history.length).toFixed(2));
  } else if (typeof instructor.avgScore === "number") {
    avgScore = instructor.avgScore;
  }

  const newInstructor = {
    id: instructor.id || `inst_${Date.now()}`,
    name: instructor.name || "이름 없음",
    photo: instructor.photo || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(instructor.name || "unknown")}`,
    affiliation: instructor.affiliation || "",
    position: instructor.position || "",
    contact: {
      email: instructor.contact?.email || "",
      phone: instructor.contact?.phone || ""
    },
    lectureAreas: Array.isArray(instructor.lectureAreas) ? instructor.lectureAreas : [],
    status: instructor.status || "Under Review",
    avgScore: avgScore,
    fitEvaluation: instructor.fitEvaluation || "",
    fitTags: Array.isArray(instructor.fitTags) ? instructor.fitTags : [],
    unfitTags: Array.isArray(instructor.unfitTags) ? instructor.unfitTags : [],
    lectureHistory: history
  };

  instructors.push(newInstructor);
  
  if (typeof window !== "undefined" && window.localStorage) {
    localStorage.setItem("ls_instructors", JSON.stringify(instructors));
  }
  return newInstructor;
}

/**
 * Update an existing instructor's details.
 * Re-calculates average rating if the lecture history was modified.
 * @param {string} id - The instructor ID
 * @param {Object} updatedData - Updated fields
 * @returns {Object} The updated instructor object
 */
export function updateInstructor(id, updatedData) {
  const instructors = getInstructors();
  const index = instructors.findIndex(inst => inst.id === id);
  if (index === -1) {
    throw new Error(`Instructor with id ${id} not found.`);
  }

  const existing = instructors[index];
  const history = Array.isArray(updatedData.lectureHistory) ? updatedData.lectureHistory : existing.lectureHistory;
  
  let avgScore = existing.avgScore;
  if (updatedData.lectureHistory !== undefined || updatedData.avgScore === undefined) {
    if (history.length > 0) {
      const total = history.reduce((sum, lec) => sum + (lec.rating || 0), 0);
      avgScore = parseFloat((total / history.length).toFixed(2));
    } else {
      avgScore = 0.0;
    }
  } else if (updatedData.avgScore !== undefined) {
    avgScore = updatedData.avgScore;
  }

  const updated = {
    ...existing,
    ...updatedData,
    id: existing.id, // ID must remain constant
    avgScore: avgScore,
    contact: {
      email: updatedData.contact?.email !== undefined ? updatedData.contact.email : existing.contact.email,
      phone: updatedData.contact?.phone !== undefined ? updatedData.contact.phone : existing.contact.phone
    },
    lectureHistory: history
  };

  instructors[index] = updated;

  if (typeof window !== "undefined" && window.localStorage) {
    localStorage.setItem("ls_instructors", JSON.stringify(instructors));
  }
  return updated;
}

/**
 * Add a new lecture evaluation for a specific instructor.
 * Appends to history and automatically updates the average rating.
 * @param {string} instructorId - The instructor ID
 * @param {Object} lectureData - New lecture details
 * @returns {Object} The updated instructor object
 */
export function addLectureEvaluation(instructorId, lectureData) {
  const instructors = getInstructors();
  const index = instructors.findIndex(inst => inst.id === instructorId);
  if (index === -1) {
    throw new Error(`Instructor with id ${instructorId} not found.`);
  }

  const instructor = instructors[index];
  const history = Array.isArray(instructor.lectureHistory) ? [...instructor.lectureHistory] : [];
  
  const newLecture = {
    id: lectureData.id || `lec_${Date.now()}`,
    affiliate: lectureData.affiliate || "기타",
    topic: lectureData.topic || "주제 없음",
    date: lectureData.date || new Date().toISOString().split("T")[0],
    participantType: lectureData.participantType || "일반",
    rating: typeof lectureData.rating === "number" ? lectureData.rating : 4.0,
    feedback: lectureData.feedback || ""
  };

  history.push(newLecture);

  // Recalculate average rating
  const total = history.reduce((sum, lec) => sum + (lec.rating || 0), 0);
  const avgScore = parseFloat((total / history.length).toFixed(2));

  const updated = {
    ...instructor,
    lectureHistory: history,
    avgScore: avgScore
  };

  instructors[index] = updated;

  if (typeof window !== "undefined" && window.localStorage) {
    localStorage.setItem("ls_instructors", JSON.stringify(instructors));
  }
  return updated;
}

/**
 * Delete an instructor from the pool.
 * @param {string} id - The instructor ID
 * @returns {boolean} True if successfully deleted
 */
export function deleteInstructor(id) {
  const instructors = getInstructors();
  const filtered = instructors.filter(inst => inst.id !== id);
  
  if (instructors.length === filtered.length) {
    throw new Error(`Instructor with id ${id} not found.`);
  }

  if (typeof window !== "undefined" && window.localStorage) {
    localStorage.setItem("ls_instructors", JSON.stringify(filtered));
  }
  return true;
}

/**
 * Export instructor pool to a CSV string.
 * Proper escaping for commas, newlines, and quotes is implemented.
 * @param {Array} instructors - List of instructors
 * @returns {string} The CSV formatted data
 */
export function exportToCSV(instructors) {
  const headers = [
    "ID",
    "이름",
    "소속",
    "직책",
    "이메일",
    "전화번호",
    "강의분야",
    "상태",
    "평균평점",
    "적합도평가",
    "적합태그",
    "부적합태그"
  ];

  const escapeCSV = (val) => {
    if (val === null || val === undefined) return "";
    let str = String(val);
    str = str.replace(/"/g, '""');
    if (str.includes(",") || str.includes('"') || str.includes("\n") || str.includes("\r")) {
      str = `"${str}"`;
    }
    return str;
  };

  const rows = instructors.map(inst => [
    inst.id,
    inst.name,
    inst.affiliation,
    inst.position,
    inst.contact?.email || "",
    inst.contact?.phone || "",
    (inst.lectureAreas || []).join("; "),
    inst.status,
    inst.avgScore,
    inst.fitEvaluation,
    (inst.fitTags || []).join("; "),
    (inst.unfitTags || []).join("; ")
  ]);

  return [
    headers.join(","),
    ...rows.map(row => row.map(escapeCSV).join(","))
  ].join("\r\n");
}

/**
 * Export instructor pool to a JSON string.
 * @param {Array} instructors - List of instructors
 * @returns {string} Pretty printed JSON string
 */
export function exportToJSON(instructors) {
  return JSON.stringify(instructors, null, 2);
}

/**
 * Import instructor pool from a JSON string or parsed object.
 * Performs validation, structures default fields, and stores in localStorage.
 * @param {string|Array} jsonData - JSON string or array of instructor objects
 * @returns {Array} The validated and stored instructors list
 */
export function importFromJSON(jsonData) {
  try {
    const parsed = typeof jsonData === "string" ? JSON.parse(jsonData) : jsonData;
    if (!Array.isArray(parsed)) {
      throw new Error("데이터가 올바른 강사 목록 배열 형식이 아닙니다.");
    }
    
    const validated = parsed.map((inst, index) => {
      if (!inst.name) {
        throw new Error(`인덱스 ${index}의 강사 데이터에 '이름(name)'이 누락되었습니다.`);
      }
      return {
        id: inst.id || `inst_${Date.now()}_${index}`,
        name: inst.name,
        photo: inst.photo || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(inst.name)}`,
        affiliation: inst.affiliation || "",
        position: inst.position || "",
        contact: {
          email: inst.contact?.email || "",
          phone: inst.contact?.phone || ""
        },
        lectureAreas: Array.isArray(inst.lectureAreas) ? inst.lectureAreas : [],
        status: inst.status || "Under Review",
        avgScore: typeof inst.avgScore === "number" ? inst.avgScore : 0.0,
        fitEvaluation: inst.fitEvaluation || "",
        fitTags: Array.isArray(inst.fitTags) ? inst.fitTags : [],
        unfitTags: Array.isArray(inst.unfitTags) ? inst.unfitTags : [],
        lectureHistory: Array.isArray(inst.lectureHistory) ? inst.lectureHistory : []
      };
    });
    
    if (typeof window !== "undefined" && window.localStorage) {
      localStorage.setItem("ls_instructors", JSON.stringify(validated));
    }
    return validated;
  } catch (error) {
    console.error("JSON Import failed:", error);
    throw error;
  }
}
