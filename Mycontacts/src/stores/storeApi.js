import { defineStore } from 'pinia';
import { ref } from 'vue';
import Cookies from 'js-cookie';

export const useApi = defineStore("api", () => {
  const RecTokUser = ref(null);
  const isAuth = ref(false);
  const contacts = ref([]);


  async function Register(name, email, password, confirm_password) {
    const response = await fetch("https://api-contact.epi-bluelock.bj/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, confirm_password })
    });
    const data = await response.json();
    RecTokUser.value = data;
    if (data.token) {
      Cookies.set('user_token', data.token, { expires: 1 });
      Cookies.set('user_name', data.name, { expires: 1 });
      isAuth.value = true;
    }
  }

  async function Login(email, password) {
    const response = await fetch("https://api-contact.epi-bluelock.bj/api/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    RecTokUser.value = data;

    if (data.token) {
      Cookies.set('user_token', data.token, { expires: 1 });
      Cookies.set('user_name', data.name, { expires: 1 });
      isAuth.value = true;
    }
  }

  async function Logout() {
    const token = Cookies.get('user_token');
    if (!token) return;
    await fetch("https://api-contact.epi-bluelock.bj/api/users/logout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      }
    });
    Cookies.remove('user_token');
    Cookies.remove('user_name');
    RecTokUser.value = null;
    isAuth.value = false;
  }

  async function fetchContacts() {
    const token = Cookies.get('user_token');
    if (!token) return;
    const response = await fetch("https://api-contact.epi-bluelock.bj/api/contacts?page=1&perPage=1000&order=desc&orderBy=desc", {
      headers: { "Authorization": `Bearer ${token}` }
    });
    const data = await response.json();
    contacts.value = data.data || [] ;
    console.log(data);

  }

  // async function addContact(firstname, lastname, phone, email, gender) {
  //   const token = Cookies.get('user_token');
  //   if (!token) return;
  //   const response = await fetch('https://api-contact.epi-bluelock.bj/api/contacts', {
  //     method: 'POST',
  //     headers: {
  //       'Content-Type': 'application/json',
  //       'Authorization': `Bearer ${token}`,
  //     },
  //     body: JSON.stringify({ firstname, lastname, phone, email, gender })
  //   });
  //   const data = await response.json();
  //   contacts.value.push(data);
  // }

  async function addContact(firstname, lastname, phone, email, gender) {
  const token = Cookies.get('user_token');
  if (!token) return;

  const response = await fetch('https://api-contact.epi-bluelock.bj/api/contacts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({ firstname, lastname, phone, email, gender })
  });

  const data = await response.json();
  console.log("Contact ajouté :", data);

  contacts.value.push(data);
}


//  async function deleteContact(id) {
//   const token = Cookies.get('user_token');
//   if (!token) return;

//   const response = await fetch(`https://api-contact.epi-bluelock.bj/api/contacts/${id}`, {
//     method: 'DELETE',
//     headers: {
//       'Content-Type': 'application/json',
//       'Authorization': `Bearer ${token}`,
//     },
//     // body: JSON.stringify({ firstname, lastname, phone, email, gender })
//   });
//   contacts.value =contacts.value.filter(contact => contact._id !==id)
//   const data = await response.json();
//   console.log("Contact suprimé : ",data);


// }

async function deleteContact(id) {
  const token = Cookies.get('user_token');
  if (!token) return;

  return fetch(`https://api-contact.epi-bluelock.bj/api/contacts/${id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    }
  })
    .then(response => {
      if (!response.ok) {
        console.error("Failed to delete contact");
        return;
      }
      // Mettre à jour le store local
      contacts.value = contacts.value.filter(contact => contact._id !== id);
      console.log("Contact supprimé :", id);
    })
    // .catch(error => {
    //   console.error("Erreur lors de la suppression :", error);
    // });
}
  return { RecTokUser, isAuth, contacts, Register, Login, Logout, fetchContacts, addContact,deleteContact };
}

);
