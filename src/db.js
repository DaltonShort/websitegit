import { getFirestore, collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { app } from './firebase';

export const db = getFirestore(app);

export async function fetchCollection(name) {
  const snap = await getDocs(collection(db, name));
  return snap.docs.map((d) => ({ ...d.data(), id: d.id }));
}

export const addItem = (name, data) => addDoc(collection(db, name), data);
export const deleteItem = (name, id) => deleteDoc(doc(db, name, id));
