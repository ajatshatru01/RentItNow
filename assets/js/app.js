// Default items to populate if localStorage is empty
const defaultItems = [
  {
    id: '1',
    name: 'Sony A7III Camera',
    description: 'Professional mirrorless camera perfect for events and short films. Includes 28-70mm lens and 2 batteries.',
    price: 45,
    owner: 'Alex Johnson',
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rentedTo: null,
    duration: null
  },
  {
    id: '2',
    name: 'Mountain Bike Trek Marlin',
    description: 'Great for weekend trails. Helmet and lock included. Size Large.',
    price: 20,
    owner: 'Sarah Connor',
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rentedTo: null,
    duration: null
  },
  {
    id: '3',
    name: 'MacBook Pro M2',
    description: '16GB RAM, 512GB SSD. Perfect for heavy video editing or programming projects.',
    price: 35,
    owner: 'David Lee',
    status: 'Rented',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rentedTo: 'Emma Watson',
    duration: '5 days'
  },
  {
    id: '4',
    name: 'Acoustic Guitar Yamaha',
    description: 'Beautiful warm tone, comes with a hard case, capo, and tuner.',
    price: 15,
    owner: 'Mike Chen',
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rentedTo: null,
    duration: null
  },
  {
    id: '5',
    name: 'Portable 4K Projector',
    description: 'Ideal for movie nights. Connects via HDMI or casting. Screen not included.',
    price: 25,
    owner: 'Jessica Smith',
    status: 'Available',
    image: 'https://images.unsplash.com/photo-1535016120720-40c646bebbbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rentedTo: null,
    duration: null
  },
  {
    id: '6',
    name: 'Bosch Power Drill Set',
    description: 'Includes various drill bits. Perfect for DIY home improvement projects.',
    price: 10,
    owner: 'Tom Baker',
    status: 'Requested',
    image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    rentedTo: 'John Doe',
    duration: '2 days'
  }
];

const defaultMyRentals = [
  {
    id: 'r1',
    itemName: 'Bosch Power Drill Set',
    duration: '2 days',
    status: 'Requested'
  }
];

// Initialize Data
function initData() {
  const version = localStorage.getItem('rentItNow_v');
  if (version !== '4.0') {
    // Clear old data to apply the new green theme & fixed images
    localStorage.removeItem('rentItNow_items');
    localStorage.removeItem('rentItNow_myRentals');
    localStorage.setItem('rentItNow_v', '4.0');
  }

  if (!localStorage.getItem('rentItNow_items')) {
    localStorage.setItem('rentItNow_items', JSON.stringify(defaultItems));
  }
  if (!localStorage.getItem('rentItNow_myRentals')) {
    localStorage.setItem('rentItNow_myRentals', JSON.stringify(defaultMyRentals));
  }
}

// Utility to get items
function getItems() {
  return JSON.parse(localStorage.getItem('rentItNow_items')) || [];
}

function getMyRentals() {
  return JSON.parse(localStorage.getItem('rentItNow_myRentals')) || [];
}

// Badge Color helper
function getStatusBadge(status) {
  if (status === 'Available') return '<span class="badge badge-available">🟢 Available</span>';
  if (status === 'Rented') return '<span class="badge badge-rented">🔴 Rented</span>';
  if (status === 'Requested') return '<span class="badge badge-requested">🟡 Requested</span>';
  if (status === 'Approved') return '<span class="badge badge-available">🟢 Approved</span>';
  if (status === 'Returned') return '<span class="badge badge-rented">⚪ Returned</span>';
  return `<span class="badge">${status}</span>`;
}

// RENDERERS
function renderFeaturedItems() {
  const container = document.getElementById('featured-items');
  if (!container) return;

  const items = getItems().slice(0, 3); // Get first 3

  container.innerHTML = items.map(item => `
    <div class="item-card">
      <div class="card-img-wrapper">
        <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/600x400?text=Listing+Image'">
      </div>
      <div class="card-body">
        <h3 class="card-title">${item.name}</h3>
        <div class="card-price">$${item.price} <span style="font-size: 0.9rem; font-weight: normal; color: var(--text-muted);">/ day</span></div>
        <div class="card-footer">
          ${getStatusBadge(item.status)}
          <a href="item.html?id=${item.id}" class="btn btn-outline" style="padding: 0.4rem 1rem; font-size: 0.9rem;">View</a>
        </div>
      </div>
    </div>
  `).join('');
}

function renderBrowseItems(searchQuery = '') {
  const container = document.getElementById('browse-items');
  if (!container) return;

  const items = getItems();
  const filtered = items.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (filtered.length === 0) {
    container.innerHTML = '<p class="text-center" style="grid-column: 1/-1;">No items found.</p>';
    return;
  }

  container.innerHTML = filtered.map(item => `
    <div class="item-card">
      <div class="card-img-wrapper">
        <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/600x400?text=Listing+Image'">
      </div>
      <div class="card-body">
        <h3 class="card-title">${item.name}</h3>
        <div class="card-price">$${item.price} <span style="font-size: 0.9rem; font-weight: normal; color: var(--text-muted);">/ day</span></div>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${item.description}</p>
        <div class="card-footer">
          ${getStatusBadge(item.status)}
          <a href="item.html?id=${item.id}" class="btn btn-primary" style="padding: 0.4rem 1rem; font-size: 0.9rem;">View Details</a>
        </div>
      </div>
    </div>
  `).join('');
}

function renderItemDetails() {
  const container = document.getElementById('item-details');
  if (!container) return;

  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get('id') || '1'; // Default to 1 if missing

  const items = getItems();
  const item = items.find(i => i.id === id);

  if (!item) {
    container.innerHTML = `<h2>Item not found</h2><a href="browse.html" class="btn btn-primary">Back to Browse</a>`;
    return;
  }

  container.innerHTML = `
    <div class="item-details-layout">
      <div>
        <img src="${item.image}" alt="${item.name}" class="item-details-img" onerror="this.src='https://via.placeholder.com/800x600?text=Listing+Image'">
      </div>
      <div>
        <h1 class="mb-1">${item.name}</h1>
        <div style="margin-bottom: 1.5rem;">${getStatusBadge(item.status)}</div>
        <p class="mb-3" style="font-size: 1.1rem; color: var(--text-muted);">${item.description}</p>
        
        <div style="background: var(--surface-alt); padding: 1.5rem; border-radius: var(--radius-md); margin-bottom: 2rem;">
          <p class="mb-1"><strong>Owner:</strong> ${item.owner}</p>
          <div style="font-size: 2rem; font-weight: 700; color: var(--primary);">
            $${item.price} <span style="font-size: 1.2rem; font-weight: 500; color: var(--text-muted);">/ day</span>
          </div>
        </div>
        
        ${item.status === 'Available'
      ? `<a href="rent.html?id=${item.id}" class="btn btn-primary btn-block" style="font-size: 1.1rem; padding: 1rem;">Rent Now</a>`
      : `<button class="btn btn-secondary btn-block" style="font-size: 1.1rem; padding: 1rem;" disabled>Currently Unavailable</button>`
    }
      </div>
    </div>
  `;
}

function renderListingsDashboard() {
  const myItemsContainer = document.getElementById('my-listed-items');
  const myRentalsContainer = document.getElementById('my-rentals');

  if (myItemsContainer) {
    const items = getItems();
    // In a real app we'd filter by logged-in user. Here we'll just show all items as 'My Listings' for demo purposes, 
    // or specifically ones we added. Let's just show all for the tracking dashboard demo.

    myItemsContainer.innerHTML = items.map(item => `
      <div class="dashboard-list-item">
        <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/200x200?text=Image'">
        <div class="dashboard-list-item-content">
          <h4 style="margin-bottom: 0.25rem;">${item.name}</h4>
          <div style="display: flex; gap: 1rem; align-items: center; font-size: 0.9rem; color: var(--text-muted);">
            <span>${getStatusBadge(item.status)}</span>
            ${item.status !== 'Available' ? `<span style="background: var(--surface-alt); padding: 0.2rem 0.5rem; border-radius: 4px;">To: <strong>${item.rentedTo || 'Unknown'}</strong> (${item.duration || ''})</span>` : ''}
          </div>
        </div>
        <div style="font-weight: 600; color: var(--primary);">$${item.price}/d</div>
      </div>
    `).join('');
  }

  if (myRentalsContainer) {
    const rentals = getMyRentals();
    myRentalsContainer.innerHTML = rentals.map(r => `
      <div class="dashboard-list-item">
        <div class="dashboard-list-item-content">
          <h4 style="margin-bottom: 0.25rem;">${r.itemName}</h4>
          <div style="font-size: 0.9rem; color: var(--text-muted);">
            Duration: ${r.duration}
          </div>
        </div>
        <div>
          ${getStatusBadge(r.status)}
        </div>
      </div>
    `).join('');
  }
}

// EVENT LISTENERS
document.addEventListener('DOMContentLoaded', () => {
  initData();

  renderFeaturedItems();
  renderBrowseItems();
  renderItemDetails();
  renderListingsDashboard();

  // Search functionality on Browse page
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      renderBrowseItems(e.target.value);
    });
  }

  // Pre-fill Rent Form Item Name
  const rentForm = document.getElementById('rent-form');
  if (rentForm) {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    const items = getItems();
    const item = items.find(i => i.id === id);

    if (item && document.getElementById('rent-item-name')) {
      document.getElementById('rent-item-name').value = item.name;
      // Store item ID in a hidden dataset
      rentForm.dataset.itemId = item.id;
    }
  }
});

// FORM SUBMISSIONS
function handleRentSubmit(e) {
  e.preventDefault();

  const form = document.getElementById('rent-form');
  const duration = document.getElementById('duration').value;
  const name = document.getElementById('renter-name').value;
  const itemId = form.dataset.itemId;
  const itemName = document.getElementById('rent-item-name').value;

  // Update Item Status
  if (itemId) {
    const items = getItems();
    const itemIndex = items.findIndex(i => i.id === itemId);
    if (itemIndex > -1) {
      items[itemIndex].status = 'Requested';
      items[itemIndex].rentedTo = name;
      items[itemIndex].duration = duration + ' days';
      localStorage.setItem('rentItNow_items', JSON.stringify(items));
    }
  }

  // Add to My Rentals
  const rentals = getMyRentals();
  rentals.push({
    id: 'r' + Date.now(),
    itemName: itemName,
    duration: duration + ' days',
    status: 'Requested'
  });
  localStorage.setItem('rentItNow_myRentals', JSON.stringify(rentals));

  // Show Success
  form.style.display = 'none';
  document.getElementById('success-message').style.display = 'block';
}

function handleAddListing(e) {
  e.preventDefault();

  const name = document.getElementById('item-name').value;
  const description = document.getElementById('item-desc').value;
  const price = document.getElementById('item-price').value;
  const imageUpload = document.getElementById('item-image').files[0];

  // For demo: use a placeholder image if none uploaded or we can't process file easily
  // Usually we'd read it via FileReader, but let's use a nice Unsplash fallback
  const fallbackImage = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80';

  const items = getItems();
  items.unshift({
    id: 'i' + Date.now(),
    name: name,
    description: description,
    price: price,
    owner: 'You',
    status: 'Available',
    image: fallbackImage,
    rentedTo: null,
    duration: null
  });

  localStorage.setItem('rentItNow_items', JSON.stringify(items));

  document.getElementById('add-listing-form').reset();

  // Re-render dashboard
  renderListingsDashboard();

  alert('Item successfully added to your listings!');
}
