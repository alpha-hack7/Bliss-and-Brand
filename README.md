# Bliss & Brand

Bliss & Brand is a web-based procurement platform that connects clients and suppliers. It facilitates procurement transactions by enabling clients to request quotations for desired products and suppliers to submit competitive offers.

## Key Features

- Clients can submit Requests for Quotation (RFQs).
- Suppliers can submit quotations in response to available RFQs.
- Clients can review, reject, and approve submitted quotations.
- Clients and selected suppliers can communicate and share files through an integrated messaging system.
- Clients can create and submit orders to selected suppliers.
- Suppliers can view, reject, and accept submitted orders.
- Suppliers can generate and submit invoices based on client-approved quotations.

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- CSS
- React Router
- TanStack Query
- Axios

### Backend

- Django
- Django REST Framework
- Simple JWT

### Database

- PostgreSQL

### File and Media Storage

- ImageKit
- Cloudinary

### Deployment

- Vercel (Frontend)
- Render (Backend)
- Neon (PostgreSQL Database)

### Development Tools

- Git
- GitHub
- Postman

## System Architecture

### Architecture Overview

Bliss & Brand follows a client-server architecture, with React powering the frontend and Django (Django REST Framework) handling the backend.

The frontend provides the user interface through which clients and suppliers interact with the platform. It retrieves and submits application data through API requests to the Django backend.

The backend handles business logic, user authentication and authorization, and the management of procurement operations, including RFQs, quotations, orders, and invoices. It communicates with the PostgreSQL database to store and retrieve application data, returning the appropriate responses to the frontend through the API.

ImageKit is used to store and deliver images displayed on the About and Industries pages, while Cloudinary stores and delivers the video displayed on the homepage.

### Application Workflow

1. **User Registration and Login:** New users can register as either clients or suppliers, while existing users can log in to their accounts.

2. **User Authentication:** The backend verifies users' credentials against their stored account information.

3. **Role-Based Access:** Users are granted access to application features and dashboards according to their assigned roles.

4. **RFQ Submission:** Registered clients can create and submit Requests for Quotation (RFQs).

5. **Quotation Submission:** Registered suppliers can view available open RFQs and submit quotations in response to them.

6. **Quotation Approval:** Clients review submitted quotations and can either reject or approve offers based on their procurement requirements.

7. **Order Creation:** Upon approval of a supplier's quotation, the application automatically creates an order based on the approved quotation.

8. **Invoice Generation:** Suppliers can view orders created from their approved quotations and initiate invoice generation. The application automatically generates the invoice using information from the order.

9. **Invoice Submission:** Suppliers submit generated invoices to the respective clients.

10. **Payment and Delivery:** Clients and suppliers coordinate payment and delivery arrangements through the integrated messaging system.

### Data Flow

When a supplier accesses the dashboard, the React frontend automatically sends API requests to the Django backend to retrieve relevant account information, transaction history, and available open RFQs.

For example, available RFQs are retrieved through the `api/procurement/rfqs/` API endpoint. The backend processes the request, queries the PostgreSQL database, and retrieves RFQs with an `OPEN` status. The retrieved records are then returned to the frontend through an API response and displayed on the supplier dashboard.

### Authentication and Authorization

Users log in by entering their username and password through the login form provided by the React frontend. Upon submission, the credentials are sent to the Django backend, where they are verified against the stored account information. If the credentials are valid, JWT access and refresh tokens are generated and returned to the frontend for authentication.

After authentication, the frontend automatically sends an API request to retrieve the authenticated user's information, including their assigned role. The frontend uses this information to determine which role-specific pages and features the user can access.

Authorization is enforced by the backend, which checks user permissions before allowing access to protected API endpoints. Users are denied access to resources or actions that their assigned roles do not permit.

### Database Architecture

Bliss & Brand uses PostgreSQL as its database. The Django ORM (Object-Relational Mapper) is used by the backend to interact with the database.

Database models are defined in the Django backend, where the ORM maps these models to corresponding tables in PostgreSQL. The models define the structure of the application's data and the information stored in each table.

Related records, such as RFQs, quotations, invoices, and orders, are connected using relationships such as `ForeignKey` and `OneToOneField`. These relationships allow related records to be associated and retrieved through the ORM.

### External Services and Integrations

Bliss & Brand uses the following external services:

- **ImageKit:** Hosts and delivers images displayed on the Categories and Industries pages. Image URLs are stored in frontend variables and imported into the relevant React components.

- **Cloudinary:** Hosts and delivers the video displayed on the homepage. Its URL is stored in a frontend variable named `home_video` and imported into the component responsible for displaying the video.

- **Brevo:** Handles email delivery. The Django backend uses Django's email functionality, configured to send emails through Brevo.

### Deployment Architecture

Bliss & Brand is deployed using Vercel, Render, and Neon.

- **Vercel:** Hosts and serves the React frontend to users through their browsers.
- **Render:** Hosts and runs the Django backend, which handles API requests from the frontend.
- **Neon:** Hosts the PostgreSQL database used by the Django backend.

The Django backend connects to the Neon database using a database connection URL provided by Neon. This URL is stored as an environment variable in Render and accessed through Django's settings configuration.

## Installation and Setup

### 1. Clone the Repository

Clone the repository from GitHub:

```bash
git clone https://github.com/alpha-hack7/Bliss-and-Brand.git
```

Navigate to the project directory:

```bash
cd Bliss-and-Brand
```

### 2. Frontend Setup

Navigate to the frontend directory:

```bash
cd react-frontend
```

Install frontend dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

### 3. Backend Setup

Navigate to the backend directory from the project root:

```bash
cd django-backend
```

Create a Python virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment.

**Windows (PowerShell):**

```powershell
.venv\Scripts\Activate.ps1
```

**Linux/macOS:**

```bash
source .venv/bin/activate
```

Install backend dependencies:

```bash
pip install -r requirements.txt
```

Configure the required environment variables, then apply database migrations:

```bash
py manage.py migrate
```

Start the Django development server:

```bash
py manage.py runserver
```

## Environment Variables

Bliss & Brand requires environment variables to configure the Django backend and React frontend.

### Backend

| Variable              | Description                                                                         |
| --------------------- | ----------------------------------------------------------------------------------- |
| `SECRET_KEY`          | Django's secret key used for cryptographic signing and security-related operations. |
| `DEBUG`               | Enables or disables Django debug mode.                                              |
| `ALLOWED_HOSTS`       | Defines the hostnames permitted to access the Django application.                   |
| `DATABASE_URL`        | PostgreSQL database connection URL.                                                 |
| `EMAIL_HOST_USER`     | SMTP username used for email authentication.                                        |
| `EMAIL_HOST_PASSWORD` | SMTP password or credential used for email authentication.                          |
| `BREVO_API_KEY`       | Brevo API authentication key, if required by other application functionality.       |
| `FRONTEND_URL`        | URL of the React frontend.                                                          |
| `SSL_REQUIRE`         | Controls whether SSL is required for the database connection.                       |

### Frontend

| Variable       | Description                         |
| -------------- | ----------------------------------- |
| `VITE_API_URL` | Base URL of the Django backend API. |

## API Documentation

### Account Endpoints

| Endpoint       | Method | Description                                            |
| -------------- | ------ | ------------------------------------------------------ |
| api/me/        | GET    | retrieves stored user data from database               |
| api/user-info/ | PATCH  | updates user data                                      |
| api/logout/    | POST   | blacklists user jwt tokens and logs them out           |
| api/login      | POST   | authenticates users by verifying submitted credentials |
| api/register/  | POST   | registers users and saves their data on the database   |
| api/delete/    | DELETE | flags user account as inactive                         |

### General Endpoints

| Endpoint     | Method | Description                                                     |
| ------------ | ------ | --------------------------------------------------------------- |
| api/contact/ | POST   | Receives messages submitted through the website's contact form. |

### Integrated Message System Endpoints

| Endpoints                            | Method | Description                                   |
| ------------------------------------ | ------ | --------------------------------------------- |
| message/                             | POST   | Allows a supplier to initiate a conversation. |
| message/conversations/               | GET    | retrieves all conversations from the database |
| message/conversations/<int:id>/      | GET    | retrieve conversation of specified id         |
| message/conversations/<int:id>/send/ | POST   | send message to someone                       |

### Notifications Endpoints

| Endpoint                       | Method | Description                          |
| ------------------------------ | ------ | ------------------------------------ |
| notifications/                 | GET    | retrieve notifications from database |
| notifications/<int:pk>/read/   | PATCH  | mark specified notification as read  |
| notifications/read-all/        | PATCH  | mark all notifications as read       |
| notifications/<int:pk>/delete/ | DELETE | delete specified notification        |

### Procurement Endpoints

#### RFQs

| Endpoint                              | Method | Description                             |
| ------------------------------------- | ------ | --------------------------------------- |
| procurement/rfq/                      | POST   | create RFQ                              |
| procurement/rfq/drafts/               | GET    | retrieve all draft rfqs                 |
| procurement/rfq/all/                  | GET    | retrieve all rfqs of authenticated user |
| procurement/rfq/attachments/          | POST   | Upload rfq attachments                  |
| procurement/rfq/<int:id>/             | GET    | retrieve specific rfq                   |
| procurement/rfq/<int:id>/close/       | PATCH  | update rfq status to closed             |
| procurement/rfq/<int:id>/open/        | PATCH  | update rfq status to open               |
| procurement/rfq/<int:id>/cancel/      | PATCH  | update rfq status to cancelled          |
| procurement/rfq/my/                   | GET    | retrieve rfqs for authenticated user    |
| procurement/rfq/<int:id>/application/ | POST   | submit quotation in response to rfq     |

#### Quotations

| Endpoint                                   | Method | Description                                        |
| ------------------------------------------ | ------ | -------------------------------------------------- |
| procurement/quotations/supplier/my/        | GET    | retrieve all quotations related with this supplier |
| procurement/quotations/client/my/          | GET    | retrieve all quotations sent to this client        |
| procurement/quotations/my/<int:id>/        | GET    | retrieve specific quotation                        |
| procurement/quotations/my/<int:id>/reject/ | PATCH  | update quotation status to rejected                |
| procurement/quotations/my/<int:id>/accept/ | PATCH  | update quotation status to accepted                |
| procurement/quotations/my/<int:id>/order/  | POST   | create an order for this particular quotation      |

#### Orders

| Endpoint                                    | Method | Description                                           |
| ------------------------------------------- | ------ | ----------------------------------------------------- |
| procurement/order/client/                   | GET    | retrieve orders placed by client                      |
| procurement/order/client/approved/          | GET    | retrieve approved client orders                       |
| procurement/order/client/<int:id>/          | GET    | retrieve single client order                          |
| procurement/order/supplier/<int:id>/        | GET    | retrieve single supplier order                        |
| procurement/order/supplier/<int:id>/approve | PATCH  | update order status to approved                       |
| procurement/order/supplier/<int:id>/reject/ | PATCH  | update order status to rejected                       |
| procurement/order/supplier/                 | GET    | retrieve all orders related to authenticated supplier |
| procurement/order/<int:id>/invoice/         | POST   | for this particular order, generate an invoice        |

#### Invoices

| Endpoint                               | Method | Description                                                  |
| -------------------------------------- | ------ | ------------------------------------------------------------ |
| procurement/invoice/supplier/          | GET    | retrieve all invoices associated with authenticated supplier |
| procurement/invoice/client/            | GET    | retrieve all invoices associated with authenticated client   |
| procurement/invoice/<int:id>/          | GET    | retrieve specific invoice                                    |
| procurement/invoice/<int:id>/paid/     | PATCH  | update invoice status to `PAID`                              |
| procurement/invoice/<int:id>/paid/all/ | GET    | retrieve all invoices with status `PAID`                     |

## Future Improvements

- **PDF Document Generation:** Introduce the ability to generate and download PDF copies of quotations, invoices, Requests for Quotation (RFQs), and orders.
- **Real-Time Messaging:** Implement WebSockets to enable real-time communication between clients and suppliers.
- **Automated Email Notifications:** Introduce automated email notifications for important procurement events, keeping users informed about relevant activities.
- **Performance and Scalability:** Improve application speed, optimize resource usage, and enhance the platform's ability to handle increasing numbers of users and transactions.
