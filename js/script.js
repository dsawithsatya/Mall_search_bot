const shops = [
  {
    name: "Phoniex Mall",
    category: "Mall",
    img: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwepbRmJhAqQn9aNzx0PpriOOkSz2FukFX13kX71AKxmnScr2r4RTppwSw-djzfIgBQkEQ3rDd6rL7yT-jbTLiKJW7XUZCMSkVuilz4-SX6JRWwUGSwneEhyMWPoghcJvJwoUzug4=s1360-w1360-h1020-rw",
    location: "Chennai",
    contact: "9876543210",
    openTime: "10:00",
    closeTime: "22:00",
    mapUrl: "https://maps.app.goo.gl/U27Bu94XyCAksJj16"
  },
  {
    name: "Express Avenue",
    category: "Mall",
    img: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweq_QGEMqA_017Ck0cwJBZDCNoSk__zcgqzzDE3xwfF1W2xpfr-wpCL3TK5LKwrU7EOthnq-RWnyLdknJU5X7MpESbKBV1v0MOzC-1kMyGnIvs57unE8gVw6JLmb0hVKiwjzgHy3=s1360-w1360-h1020-rw",
    location: "Chennai",
    contact: "9988776655",
    openTime: "11:00",
    closeTime: "23:00",
    mapUrl: "https://maps.app.goo.gl/b4jJ8m2xEqwrwKpb7"
  },
  {
    name: "The Marina Mall",
    category: "Mall",
    img: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwer2UbKwZ30eZ0agHa5_XtM5hoMH962L9OiMSXNgIJeG4Xx1QA1R8CLvLNIZV1WGU_xPTRoyFC_D17NUo4g0H7CXjUcm27HHSSMsuFZxnUoy3qq2FmL9EtW_JKIUE577eROBE9leUQ=s1360-w1360-h1020-rw",
    location: "Chennai",
    contact: "9994919054",
    openTime: "10:30",
    closeTime: "22:30",
    mapUrl: ""
  },
  {
    name: "Nexus Mall Hyderabad",
    category: "Mall",
    img: "https://lh3.googleusercontent.com/gps-cs-s/AHVAweqwktB4luRhT43JfZGKhmouHs9SPiRD0xBVSfS57tTEoZZjkl3YGxXXV05Q56osPk4jxsHK8YqXBsti6ovfOcQAy3j-JRVAnNax6l2rhZmSFA5KwMlFmgviO03fgzXEJ66xj3jd=s1360-w1360-h1020-rw",
    location: "Hyderabad",
    contact: "9990326661",
    openTime: "10:00",
    closeTime: "22:00",
    mapUrl: "https://maps.app.goo.gl/bwuLukY8uLEnrYij9"
  },
  {
    name: "UB City Mall",
    category: "Mall",
    img: "https://lh3.googleusercontent.com/gps-cs-s/AHVAwer1gMaPxLmOkH3LkYOGVAS9q3H3za0ay2oj3MaK5F5PkpbL2pr3ymkR6oBGjziz_AzFmXPSvG3JZ-fbaxx9wutBnbcL9Mg6U1VnuVyn7rFdeZM4dUXE7JveSXPvldSqmehwa8fC=w325-h218-n-k-no",
    location: "Bengaluru",
    contact: "9988773467",
    openTime: "11:00",
    closeTime: "23:00",
    mapUrl: "https://maps.app.goo.gl/15Ws1eEmmb81FZQD7"
  },
  {
    name: "Galeria Mall Panjagutta",
    category: "Mall",
    img: "https://lh3.googleusercontent.com/p/AF1QipPPz3WIJTX9cOFpemTapaWP_1Aksj_hVvNKnig9=s1360-w1360-h1020-rw",
    location: "Hyderabad",
    contact: "9988771234",
    openTime: "10:00",
    closeTime: "22:00",
    mapUrl: "https://maps.app.goo.gl/q6gDjBihPs1waKA5A"
  }
];

const container = document.getElementById("shopsContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

// 🔹 AUTO STATUS FUNCTION
function getStatus(openTime, closeTime) {
  const now = new Date();

  const [oh, om] = openTime.split(":").map(Number);
  const [ch, cm] = closeTime.split(":").map(Number);

  const open = new Date();
  open.setHours(oh, om, 0);

  const close = new Date();
  close.setHours(ch, cm, 0);

  return now >= open && now <= close ? "Open" : "Closed";
}

function displayShops(data) {
  if (!container) return;
  container.innerHTML = "";

  data.forEach(shop => {
    const status = getStatus(shop.openTime, shop.closeTime);
    const color = status === "Open" ? "green" : "red";

    container.innerHTML += `
      <div class="col-md-4 mb-3">
        <div class="card shadow">
          <div class="card-body">
            <h5 class="card-title">${shop.name}</h5>
            <img src="${shop.img}" style="height:100px;width:200px">
            <p>Category: ${shop.category}</p>
            <p>Location: ${shop.location}</p>
            <p>
              Status:
              <strong style="color:${color}">
                ${status}
              </strong>
            </p>
            <p>Timings: ${shop.openTime} - ${shop.closeTime}</p>
            <p>Contact: ${shop.contact}</p>
            <a href="${shop.mapUrl}" target="_blank"
               class="btn btn-sm btn-outline-primary">
              View on Map
            </a>
          </div>
        </div>
      </div>
    `;
  });
}

if (container) {
  displayShops(shops);
  searchInput.addEventListener("input", filterShops);
  categoryFilter?.addEventListener("change", filterShops);
}

function filterShops() {
  const searchValue = searchInput.value.toLowerCase();

  const filtered = shops.filter(shop =>
    shop.name.toLowerCase().includes(searchValue) ||
    shop.location.toLowerCase().includes(searchValue)
  );

  displayShops(filtered);
}

// 🔄 Auto refresh status every 1 minute
setInterval(() => displayShops(shops), 60000);

function validateForm() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if (!name || !email || !message) {
    alert("All fields are required");
    return false;
  }

  alert("Message sent successfully!");
  return true;
}