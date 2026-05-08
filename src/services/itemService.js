import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase/firebase";

const collectionRef = collection(db, "items");

export const createItem = async (data) => {
  return await addDoc(collectionRef, {
    ...data,
    createdAt: serverTimestamp(),
  });
};

export const getItems = async () => {
  const snapshot = await getDocs(collectionRef);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const getSingleItem = async (id) => {
  const docRef = doc(db, "items", id);
  const snapshot = await getDoc(docRef);

  if (snapshot.exists()) {
    return {
      id: snapshot.id,
      ...snapshot.data(),
    };
  }

  return null;
};

export const updateItem = async (id, data) => {
  const docRef = doc(db, "items", id);

  await updateDoc(docRef, data);
};

export const deleteItem = async (id) => {
  const docRef = doc(db, "items", id);

  await deleteDoc(docRef);
};