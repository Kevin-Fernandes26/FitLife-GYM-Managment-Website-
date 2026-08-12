import React, { useEffect, useMemo, useState } from "react";
import {
  createGym,
  deleteGym,
  deleteTrainer,
  getAllGyms,
  getAllTrainers,
  getAllUsers,
  getUserById,
  updateGym,
  updateTrainer,
  updateUser,
  setUserActiveStatus,
  deleteUser,
  promoteUserToAdmin,
  getAllMemberships,
  getAllSubscriptions,
  createSubscription,
  cancelSubscription,
  getAllTrainerRequests
} from "../../api";
import { useNavigate } from "react-router-dom";
import AdminLeavePanel from "./AdminLeavePanel";
import "../styles/Adminpage.css";

const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase() || "—";

function Adminpage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [adminProfile, setAdminProfile] = useState(null);

const [adminProfileForm, setAdminProfileForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: ""
});

  const [members, setMembers] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [gyms, setGyms] = useState([]);
  const [membershipPlans, setMembershipPlans] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [trainerRequests, setTrainerRequests] = useState([]);

  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Member management
  const [selectedMember, setSelectedMember] = useState(null);
  const [memberAction, setMemberAction] = useState(null);
  const [savingMember, setSavingMember] = useState(false);
  const [gymModalOpen, setGymModalOpen] = useState(false);
  const [editingGym, setEditingGym] = useState(null);
  const [savingGym, setSavingGym] = useState(false);
  const [gymForm, setGymForm] = useState({ gymName: "", ownerName: "", address: "", city: "", phone: "", email: "", openingTime: "06:00", closingTime: "22:00", description: "" });

  const [editForm, setEditForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    age: "",
    height: "",
    weight: "",
    gender: "",
    fitnessLevel: "",
    goal: "",
    membershipId: "",
  });

  // =========================
  // LOAD DATA
  // =========================

  const loadData = async () => {
    setLoading(true);
    setError("");

    const results = await Promise.allSettled([
      getAllUsers(),
      getAllTrainers(),
      getAllGyms(),
      getAllMemberships(),
      getAllSubscriptions(),
      getAllTrainerRequests(),
    ]);

    

    const [usersResult, trainersResult, gymsResult, membershipResult, subscriptionResult, trainerRequestsResult] = results;

    if (usersResult.status === "fulfilled") {
      setMembers(usersResult.value.data || []);
    }

    if (trainersResult.status === "fulfilled") {
      setTrainers(trainersResult.value.data || []);
    }

    if (gymsResult.status === "fulfilled") {
      setGyms(gymsResult.value.data || []);
    }
    if (membershipResult.status === "fulfilled") setMembershipPlans(membershipResult.value.data || []);
    if (subscriptionResult.status === "fulfilled") setSubscriptions(subscriptionResult.value.data || []);
    if (trainerRequestsResult.status === "fulfilled") setTrainerRequests(trainerRequestsResult.value.data || []);

    if (results.every((result) => result.status === "rejected")) {
      setError(
        "Unable to load management data. Check that the FitLife server is running."
      );
    }

    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    const userId = localStorage.getItem("userId");

    if (!userId) {
        return;
    }

    const loadAdminProfile = async () => {
        try {
            const response = await getUserById(userId);

const user = response.data;

setAdminProfile(user);

setAdminProfileForm({
    firstName: user.firstName || "",
    lastName: user.lastName || "",
    email: user.email || "",
    phone: user.phone || ""
});
        } catch (error) {
            console.error("Failed to load admin profile:", error);
        }
    };

    loadAdminProfile();
}, []);

  // =========================
  // SEARCH
  // =========================

  const filteredMembers = useMemo(
  () =>
    members
      .filter((member) => member.role === "USER")
      .filter((member) =>
        `${member.firstName || ""} ${member.lastName || ""} ${
          member.email || ""
        }`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
  [members, search]
);

  const filteredTrainers = useMemo(
    () =>
      trainers.filter((trainer) => {
        const user = trainer.user || {};

        return `${user.firstName || ""} ${user.lastName || ""} ${
          user.email || ""
        } ${trainer.specialization || ""}`
          .toLowerCase()
          .includes(search.toLowerCase());
      }),
    [trainers, search]
  );

  const filteredGyms = useMemo(
    () =>
      gyms.filter((gym) =>
        `${gym.gymName || ""} ${gym.city || ""} ${gym.ownerName || ""}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [gyms, search]
  );

  const changeTab = (tab) => {
    setSearch("");
    setActiveTab(tab);
  };
  const handleAdminProfileChange = (e) => {
    const { name, value } = e.target;

    setAdminProfileForm((prev) => ({
        ...prev,
        [name]: value
    }));
};

const handleAdminProfileSave = async (e) => {
    e.preventDefault();

    const userId = localStorage.getItem("userId");

    if (!userId) {
        alert("Admin user ID not found.");
        return;
    }

    try {
        await updateUser(userId, {
            firstName: adminProfileForm.firstName,
            lastName: adminProfileForm.lastName,
            email: adminProfileForm.email,
            phone: adminProfileForm.phone
        });

        setAdminProfile((prev) => ({
            ...prev,
            firstName: adminProfileForm.firstName,
            lastName: adminProfileForm.lastName,
            email: adminProfileForm.email,
            phone: adminProfileForm.phone
        }));

        // Keep navbar/local storage name updated
        localStorage.setItem(
            "firstName",
            adminProfileForm.firstName
        );

        alert("Profile updated successfully!");

    } catch (error) {
        console.error("Failed to update admin profile:", error);

        alert(
            error.response?.data?.message ||
            "Failed to update admin profile."
        );
    }
};

  // =========================
  // MEMBER DETAILS
  // =========================

  const viewMember = async (member) => {
    try {
      const response = await getUserById(member.id);

      setSelectedMember(response.data);
      setMemberAction("view");
    } catch (error) {
      console.error(error);
      alert("Unable to load member details.");
    }
  };

  // =========================
  // OPEN EDIT
  // =========================

  const openEditMember = (member) => {
    const activeSubscription = subscriptions.find((subscription) => subscription.userId === member.id && subscription.active !== false && new Date(`${subscription.endDate}T23:59:59`) >= new Date());
    setSelectedMember(member);

    setEditForm({
      firstName: member.firstName || "",
      lastName: member.lastName || "",
      email: member.email || "",
      phone: member.phone || "",
      age: member.age ?? "",
      height: member.height ?? "",
      weight: member.weight ?? "",
      gender: member.gender || "",
      fitnessLevel: member.fitnessLevel || "",
      goal: member.goal || "",
      membershipId: activeSubscription?.membershipId || "",
    });

    setMemberAction("edit");
  };

  // =========================
  // FORM CHANGE
  // =========================

  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================
  // SAVE MEMBER
  // =========================

  const saveMember = async (e) => {
    e.preventDefault();

    if (savingMember) return;

    try {
      setSavingMember(true);

      await updateUser(selectedMember.id, {
        firstName: editForm.firstName,
        lastName: editForm.lastName,
        email: editForm.email,
        phone: editForm.phone,
        age: editForm.age ? Number(editForm.age) : null,
        height: editForm.height ? Number(editForm.height) : null,
        weight: editForm.weight ? Number(editForm.weight) : null,
        gender: editForm.gender || null,
        fitnessLevel: editForm.fitnessLevel || null,
        goal: editForm.goal || null,
      });

      const currentSubscription = subscriptions.find((subscription) => subscription.userId === selectedMember.id && subscription.active !== false && new Date(`${subscription.endDate}T23:59:59`) >= new Date());
      const selectedPlanId = editForm.membershipId ? Number(editForm.membershipId) : null;
      if (currentSubscription && currentSubscription.membershipId !== selectedPlanId) await cancelSubscription(currentSubscription.id);
      if (selectedPlanId && (!currentSubscription || currentSubscription.membershipId !== selectedPlanId)) await createSubscription({ userId: selectedMember.id, membershipId: selectedPlanId, active: true });

      alert("Member updated successfully.");

      closeMemberModal();
      await loadData();
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Unable to update member."
      );
    } finally {
      setSavingMember(false);
    }
  };

  // =========================
  // ACTIVATE / DEACTIVATE
  // =========================

  const toggleMemberStatus = async (member) => {
    const newStatus = member.active === false;

    const action = newStatus ? "activate" : "deactivate";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${member.firstName} ${member.lastName}?`
    );

    if (!confirmed) return;

    try {
      await setUserActiveStatus(member.id, newStatus);

      alert(
        newStatus
          ? "Member activated successfully."
          : "Member deactivated successfully."
      );

      await loadData();
    } catch (error) {
      console.error(error);
      alert("Unable to change member status.");
    }
  };

  // =========================
  // DELETE MEMBER
  // =========================

  const deleteMember = async (member) => {
    const confirmed = window.confirm(
      `Delete ${member.firstName} ${member.lastName} permanently?\n\nThis action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      await deleteUser(member.id);

      alert("Member deleted successfully.");

      await loadData();
    } catch (error) {
      console.error(error);
      alert(
        error.response?.data?.message ||
        error.response?.data ||
        "Unable to delete member."
      );
    }
  };

  const promoteMemberToAdmin = async (member) => {

  const confirmed = window.confirm(
    `Make ${member.firstName} ${member.lastName} an administrator?`
  );

  if (!confirmed) return;

  try {

    await promoteUserToAdmin(member.id);

    alert(
      `${member.firstName} ${member.lastName} is now an administrator.`
    );

    closeMemberModal();

    await loadData();

  } catch (error) {

    console.error(error);

    alert(
      error.response?.data?.message ||
      "Unable to promote this account."
    );
  }
};
const promoteTrainerToAdmin = async (trainer) => {
  const user = trainer.user;

  if (!user?.id) {
    alert("Unable to find the trainer's user account.");
    return;
  }

  const confirmed = window.confirm(
    `Make ${user.firstName} ${user.lastName} an administrator?`
  );

  if (!confirmed) return;

  try {
    await promoteUserToAdmin(user.id);

    alert(
      `${user.firstName} ${user.lastName} is now an administrator.`
    );

    closeMemberModal();
    await loadData();

  } catch (error) {
    console.error("Promote trainer error:", error);

    alert(
      error.response?.data?.message ||
      "Unable to promote trainer."
    );
  }
};

  // =========================
  // CLOSE MODAL
  // =========================

  const closeMemberModal = () => {
    setSelectedMember(null);
    setMemberAction(null);
  };

  const openGymModal = (gym = null) => {
    setEditingGym(gym);
    setGymForm(gym ? { ...gym } : { gymName: "", ownerName: "", address: "", city: "", phone: "", email: "", openingTime: "06:00", closingTime: "22:00", description: "" });
    setGymModalOpen(true);
  };

  const saveGym = async (event) => {
    event.preventDefault();
    setSavingGym(true);
    try {
      if (editingGym) await updateGym(editingGym.id, gymForm);
      else await createGym(gymForm);
      setGymModalOpen(false);
      await loadData();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Unable to save this gym location.");
    } finally { setSavingGym(false); }
  };

  const removeGym = async (gym) => {
    if (!window.confirm(`Delete ${gym.gymName}? This cannot be undone.`)) return;
    try { await deleteGym(gym.id); await loadData(); }
    catch (error) { console.error(error); alert("Unable to delete this gym location."); }
  };

  const toggleTrainerAvailability = async (trainer) => {
    const available = trainer.available === false;
    try {
      await updateTrainer(trainer.id, { ...trainer, available });
      await loadData();
    } catch (error) { console.error(error); alert("Unable to update trainer availability."); }
  };

  const removeTrainer = async (trainer) => {
    if (!window.confirm(`Remove ${trainer.user?.firstName || "this trainer"} from the trainer roster?`)) return;
    try { await deleteTrainer(trainer.id); await loadData(); }
    catch (error) { console.error(error); alert("Unable to remove this trainer."); }
  };

  // =========================
  // EMPTY STATE
  // =========================

  const EmptyState = ({ label }) => (
    <div className="admin-empty">
      <h4>No {label} found</h4>
      <p>
        Try a different search or add your first {label}.
      </p>
    </div>
  );

  // =========================
  // MEMBER TABLE
  // =========================

  const MemberTable = () => (
    <div className="admin-section">
      <div className="section-header">
        <div>
          <span className="section-eyebrow">Directory</span>
          <h2>Members</h2>
          <p>{filteredMembers.length} people in your community</p>
        </div>

        <button className="admin-btn primary" onClick={() => navigate("/register")}>
          + Add member
        </button>
      </div>

      {filteredMembers.length > 0 ? (
        <div className="member-table-wrapper">
          <table className="member-table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Fitness Goal</th>
                <th>Level</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {filteredMembers.map((member) => (
                <tr key={member.id}>
                  <td>
                    <div className="member-cell">
                      <div className="avatar">
                        {initials(
                          `${member.firstName} ${member.lastName}`
                        )}
                      </div>

                      <div>
                        <strong>
                          {member.firstName} {member.lastName}
                        </strong>

                        <small>
                          {member.email || "No email added"}
                        </small>
                      </div>
                    </div>
                  </td>

                  <td>
                    {member.goal || "Not set"}
                  </td>

                  <td>
                    <span className="level-badge">
                      {member.fitnessLevel || "New"}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`status ${
                        member.active === false
                          ? "away"
                          : "active"
                      }`}
                    >
                      {member.active === false
                        ? "Inactive"
                        : "Active"}
                    </span>
                  </td>

                  <td>
                    <button
                      className="more-btn"
                      aria-label={`Manage ${member.firstName}`}
                      onClick={() => {
                        setSelectedMember(member);
                        setMemberAction("menu");
                      }}
                    >
                      •••
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState label="members" />
      )}
    </div>
  );

  // =========================
  // TRAINERS
  // =========================

  const TrainerGrid = () => (
    <div className="admin-section">
      <div className="section-header">
        <div>
          <span className="section-eyebrow">Your team</span>
          <h2>Trainers</h2>
          <p>{filteredTrainers.length} coaches currently listed</p>
        </div>

        <button className="admin-btn primary" onClick={() => navigate("/register")}>
          + Add trainer
        </button>
      </div>

      <div className="trainer-grid">
        {filteredTrainers.map((trainer) => {
          const user = trainer.user || {};

          return (
            <div className="trainer-card" key={trainer.id}>
              <div className="trainer-top">
                <div className="avatar large">
                  {initials(
                    `${user.firstName} ${user.lastName}`
                  )}
                </div>

                <span
                  className={`status ${
                    trainer.available === false
                      ? "away"
                      : "active"
                  }`}
                >
                  {trainer.available === false
                    ? "Away"
                    : "Available"}
                </span>
              </div>

              <h3>
                {user.firstName} {user.lastName}
              </h3>

              <p>
                {trainer.specialization || "Fitness coach"}
              </p>
              <p>
  Account Type: {user.role || "TRAINER"}
</p>
              <p>Trainer ID: #{trainer.id}</p>
              <p>{user.email || "Email not provided"}</p>
              {user.phone && <p>{user.phone}</p>}
              <p>{trainerRequests.filter((request) => request.trainerId === trainer.id && request.status === "ACCEPTED").length} assigned members</p>

              <div className="trainer-meta">
                <span>
                  ★ {trainer.rating || "New"}
                </span>

                <span>
                  {trainer.yearsOfExperience || 0} yrs exp.
                </span>
              </div>

              <div className="card-actions">

  <button
    className="admin-btn ghost"
    onClick={() => toggleTrainerAvailability(trainer)}
  >
    {trainer.available === false
      ? "Set available"
      : "Set away"}
  </button>

  <button
    className="admin-btn ghost"
    onClick={() => promoteTrainerToAdmin(trainer)}
  >
    Make admin
  </button>

  <button
    className="admin-btn danger"
    onClick={() => removeTrainer(trainer)}
  >
    Remove
  </button>

</div>
            </div>
          );
        })}
      </div>

      {!loading && !filteredTrainers.length && (
        <EmptyState label="trainers" />
      )}

      <AdminLeavePanel />
    </div>
  );

  // =========================
  // GYMS
  // =========================

  const GymGrid = () => (
    <div className="admin-section">
      <div className="section-header">
        <div>
          <span className="section-eyebrow">Locations</span>
          <h2>Gyms</h2>
          <p>{filteredGyms.length} facilities in your network</p>
        </div>

        <button className="admin-btn primary" onClick={() => openGymModal()}>
          + Add location
        </button>
      </div>

      <div className="gym-grid">
        {filteredGyms.map((gym) => (
          <div className="gym-card" key={gym.id}>
            <div className="gym-image">
              FITLIFE
            </div>

            <span className="status active">
              Open
            </span>

            <h3>{gym.gymName}</h3>

            <p>
              {gym.address || "Address coming soon"}
              {gym.city ? `, ${gym.city}` : ""}
            </p>

            <div className="gym-hours">
              <span>Hours</span>

              <strong>
                {gym.openingTime || "06:00"} –{" "}
                {gym.closingTime || "22:00"}
              </strong>
            </div>

            <div className="card-actions">
              <button className="admin-btn ghost" onClick={() => openGymModal(gym)}>Edit location</button>
              <button className="admin-btn danger" onClick={() => removeGym(gym)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {!loading && !filteredGyms.length && (
        <EmptyState label="gyms" />
      )}
    </div>
  );

  // =========================
  // TABS
  // =========================

  const tabs = [
    ["overview", "Overview"],
    ["members", "Members"],
    ["trainers", "Trainers"],
    ["gyms", "Gyms"],
    ["profile", "Edit Profile"],
];

  const totalMembers = members.filter(
  (member) => member.role === "USER"
).length;

const totalTrainers = trainers.filter(
  (trainer) => trainer.user?.role === "TRAINER"
).length;

const totalPeople = totalMembers + totalTrainers;

  // =========================
  // PAGE
  // =========================

  return (
    <>
      <div className="admin-page">
        <aside className="admin-sidebar">
          <div className="admin-brand">
            <span>F</span>
            FITLIFE
          </div>

          <p className="sidebar-title">
            Management
          </p>

          {tabs.map(([id, label]) => (
            <button
              key={id}
              className={
                activeTab === id
                  ? "side-link selected"
                  : "side-link"
              }
              onClick={() => changeTab(id)}
            >
              {label}
            </button>
          ))}

          <div className="sidebar-help">
            <strong>Need help?</strong>
            <span>Visit the support centre</span>
          </div>
        </aside>

        <main className="admin-content">
          <div className="admin-header">
            <div>
              <span className="section-eyebrow">
                FitLife Control Centre
              </span>

              <h1>
                {activeTab === "overview"
                  ? "Good morning, Admin."
                  : activeTab.charAt(0).toUpperCase() +
                    activeTab.slice(1)}
              </h1>

              <p>
                Here's what's happening across your
                fitness community.
              </p>
            </div>

            <div className="admin-profile">
              <button
                className="admin-btn ghost"
                onClick={loadData}
                disabled={loading}
              >
                {loading ? "Refreshing..." : "Refresh"}
              </button>

              <div className="admin-avatar">
                AD
              </div>

              <div>
                <strong>Administrator</strong>
                <span>System admin</span>
              </div>
            </div>
          </div>

          {error && (
            <div className="admin-error">
              {error}

              <button onClick={loadData}>
                Try again
              </button>
            </div>
          )}

          {activeTab !== "overview" && (
            <div className="admin-search">
              <span>⌕</span>

              <input
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder={`Search ${activeTab}...`}
              />
            </div>
          )}

          {activeTab === "overview" && (
            <>
              <div className="stats-grid">
                <div className="stat-card">
                  <span>Total members</span>
                  <strong>{members.filter(x => x.role === "USER").length}</strong>
                  <small>Registered community</small>
                </div>

                <div className="stat-card">
                  <span>Active trainers</span>
                  <strong>
                    {
                      trainers.filter(
                        (trainer) =>
                          trainer.active !== false
                      ).length
                    }
                  </strong>
                  <small>Ready to coach</small>
                </div>

                <div className="stat-card">
                  <span>Gym locations</span>
                  <strong>{gyms.length}</strong>
                  <small>In your network</small>
                </div>

                <div className="stat-card">
                  <span>People managed</span>
                  <strong>{totalPeople}</strong>
                  <small>Members & trainers</small>
                </div>
              </div>

              <div className="overview-grid">
                <MemberTable />

                <div className="operations-card">
                  <span className="section-eyebrow">
                    At a glance
                  </span>

                  <h2>Operations</h2>

                  <div className="operation">
                    <strong>Member directory</strong>
                    <span>
                      {members.filter(x => x.role === "USER").length} profiles available to manage
                    </span>
                  </div>

                  <div className="operation">
                    <strong>Trainer roster</strong>
                    <span>
                      {
                        trainers.filter(
                          (trainer) =>
                            trainer.available !== false
                        ).length
                      }{" "}
                      coaches currently available
                    </span>
                  </div>

                  <div className="operation">
                    <strong>Facility network</strong>
                    <span>
                      {gyms.length} active locations
                      online
                    </span>
                  </div>

                  <button
                    className="admin-btn ghost full"
                    onClick={() => changeTab("gyms")}
                  >
                    Manage facilities →
                  </button>
                </div>
              </div>
            </>
          )}

          {activeTab === "members" && <MemberTable />}
          {activeTab === "trainers" && <TrainerGrid />}
          {activeTab === "gyms" && <GymGrid />}
          {activeTab === "profile" && (
  <div className="admin-profile-page">

    <div className="section-header">
      <div>
        <span className="section-eyebrow">
          Administrator
        </span>

        <h2>Edit Profile</h2>

        <p>
          Update your administrator account information.
        </p>
      </div>
    </div>

    <form
      className="admin-form"
      onSubmit={handleAdminProfileSave}
    >

      <div className="form-grid">

        <div className="admin-form-group">
          <label>First Name</label>

          <input
            type="text"
            name="firstName"
            value={adminProfileForm.firstName}
            onChange={handleAdminProfileChange}
            placeholder="Enter first name"
            required
          />
        </div>

        <div className="admin-form-group">
          <label>Last Name</label>

          <input
            type="text"
            name="lastName"
            value={adminProfileForm.lastName}
            onChange={handleAdminProfileChange}
            placeholder="Enter last name"
            required
          />
        </div>

        <div className="admin-form-group">
          <label>Email</label>

          <input
            type="email"
            name="email"
            value={adminProfileForm.email}
            onChange={handleAdminProfileChange}
            placeholder="Enter email"
            required
          />
        </div>

        <div className="admin-form-group">
          <label>Phone</label>

          <input
            type="tel"
            name="phone"
            value={adminProfileForm.phone}
            onChange={handleAdminProfileChange}
            placeholder="Enter phone number"
          />
        </div>

      </div>

      <div className="modal-footer">

        <button
          type="button"
          className="admin-btn ghost"
          onClick={() => {
            if (!adminProfile) return;

            setAdminProfileForm({
              firstName: adminProfile.firstName || "",
              lastName: adminProfile.lastName || "",
              email: adminProfile.email || "",
              phone: adminProfile.phone || ""
            });
          }}
        >
          Reset
        </button>

        <button
          type="submit"
          className="admin-btn primary"
        >
          Save Changes
        </button>

      </div>

    </form>

  </div>
)}
        </main>
      </div>

      {/* =========================
          MEMBER MENU
      ========================= */}

      {memberAction === "menu" &&
        selectedMember && (
          <div
            className="admin-modal-overlay"
            onClick={closeMemberModal}
          >
            <div
              className="admin-action-menu"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <div>
                  <span className="section-eyebrow">
                    Member management
                  </span>

                  <h3>
                    {selectedMember.firstName}{" "}
                    {selectedMember.lastName}
                  </h3>
                </div>

                <button
                  className="modal-close"
                  onClick={closeMemberModal}
                >
                  ×
                </button>
              </div>

              <button
                className="menu-action"
                onClick={() =>
                  viewMember(selectedMember)
                }
              >
                View details
              </button>

              <button
                className="menu-action"
                onClick={() =>
                  openEditMember(selectedMember)
                }
              >
                Edit member
              </button>

              <button
  className="menu-action"
  onClick={() =>
    promoteMemberToAdmin(selectedMember)
  }
>
  Make administrator
</button>

              <button
                className="menu-action"
                onClick={() =>
                  toggleMemberStatus(selectedMember)
                }
              >
                {selectedMember.active === false
                  ? "Activate member"
                  : "Deactivate member"}
              </button>

              <button
                className="menu-action danger"
                onClick={() =>
                  deleteMember(selectedMember)
                }
              >
                Delete member
              </button>
            </div>
          </div>
        )}

      {/* =========================
          MEMBER DETAILS
      ========================= */}

      {memberAction === "view" &&
        selectedMember && (
          <div
            className="admin-modal-overlay"
            onClick={closeMemberModal}
          >
            <div
              className="admin-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <div>
                  <span className="section-eyebrow">
                    Member profile
                  </span>

                  <h2>
                    {selectedMember.firstName}{" "}
                    {selectedMember.lastName}
                  </h2>
                </div>

                <button
                  className="modal-close"
                  onClick={closeMemberModal}
                >
                  ×
                </button>
              </div>

              <div className="member-details">
                <div>
                  <span>Email</span>
                  <strong>
                    {selectedMember.email || "Not provided"}
                  </strong>
                </div>

                <div>
                  <span>Phone</span>
                  <strong>
                    {selectedMember.phone || "Not provided"}
                  </strong>
                </div>

                <div>
                  <span>Age</span>
                  <strong>
                    {selectedMember.age || "Not provided"}
                  </strong>
                </div>

                <div>
                  <span>Gender</span>
                  <strong>
                    {selectedMember.gender || "Not provided"}
                  </strong>
                </div>

                <div>
                  <span>Height</span>
                  <strong>
                    {selectedMember.height
                      ? `${selectedMember.height} cm`
                      : "Not provided"}
                  </strong>
                </div>

                <div>
                  <span>Weight</span>
                  <strong>
                    {selectedMember.weight
                      ? `${selectedMember.weight} kg`
                      : "Not provided"}
                  </strong>
                </div>

                <div>
                  <span>Fitness Level</span>
                  <strong>
                    {selectedMember.fitnessLevel ||
                      "Not set"}
                  </strong>
                </div>

                <div>
                  <span>Goal</span>
                  <strong>
                    {selectedMember.goal || "Not set"}
                  </strong>
                </div>

                <div>
                  <div>
  <span>Account Type</span>
  <div>
  <span>Membership</span>
  <strong>
    {(() => {
      const subscription = subscriptions.find(
        (s) =>
          s.userId === selectedMember.id &&
          s.active !== false &&
          new Date(`${s.endDate}T23:59:59`) >= new Date()
      );

      return subscription
        ? subscription.membershipName
        : "No active membership";
    })()}
  </strong>
</div>
  <strong>
    {selectedMember.role || "USER"}
  </strong>
</div>
                  <span>Status</span>
                  <strong>
                    {selectedMember.active === false
                      ? "Inactive"
                      : "Active"}
                  </strong>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  className="admin-btn ghost"
                  onClick={() =>
                    openEditMember(selectedMember)
                  }
                >
                  Edit member
                </button>

                <button
                  className="admin-btn primary"
                  onClick={closeMemberModal}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

      {/* =========================
          EDIT MEMBER
      ========================= */}

      {memberAction === "edit" &&
        selectedMember && (
          <div
            className="admin-modal-overlay"
            onClick={closeMemberModal}
          >
            <div
              className="admin-modal edit-modal"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <div>
                  <span className="section-eyebrow">
                    Member management
                  </span>

                  <h2>Edit Member</h2>
                </div>

                <button
                  className="modal-close"
                  onClick={closeMemberModal}
                >
                  ×
                </button>
              </div>

              <form onSubmit={saveMember}>
                <div className="form-grid">
                  <div className="admin-form-group">
                    <label>First Name</label>

                    <input
                      name="firstName"
                      value={editForm.firstName}
                      onChange={handleEditChange}
                      required
                    />
                  </div>

                  <div className="admin-form-group">
                    <label>Last Name</label>

                    <input
                      name="lastName"
                      value={editForm.lastName}
                      onChange={handleEditChange}
                      required
                    />
                  </div>

                  <div className="admin-form-group full">
                    <label>Email</label>

                    <input
                      type="email"
                      name="email"
                      value={editForm.email}
                      onChange={handleEditChange}
                      required
                    />
                  </div>

                  <div className="admin-form-group">
                    <label>Phone</label>

                    <input
                      name="phone"
                      value={editForm.phone}
                      onChange={handleEditChange}
                    />
                  </div>

                  <div className="admin-form-group">
                    <label>Age</label>

                    <input
                      type="number"
                      name="age"
                      value={editForm.age}
                      onChange={handleEditChange}
                    />
                  </div>

                  <div className="admin-form-group">
                    <label>Height (cm)</label>

                    <input
                      type="number"
                      step="0.1"
                      name="height"
                      value={editForm.height}
                      onChange={handleEditChange}
                    />
                  </div>

                  <div className="admin-form-group">
                    <label>Weight (kg)</label>

                    <input
                      type="number"
                      step="0.1"
                      name="weight"
                      value={editForm.weight}
                      onChange={handleEditChange}
                    />
                  </div>

                  <div className="admin-form-group">
                    <label>Gender</label>

                    <select
                      name="gender"
                      value={editForm.gender}
                      onChange={handleEditChange}
                    >
                      <option value="">
                        Select gender
                      </option>
                      <option value="MALE">Male</option>
                      <option value="FEMALE">Female</option>
                      <option value="OTHER">Other</option>
                    </select>
                  </div>

                  <div className="admin-form-group">
                    <label>Fitness Level</label>

                    <select
                      name="fitnessLevel"
                      value={editForm.fitnessLevel}
                      onChange={handleEditChange}
                    >
                      <option value="">
                        Select level
                      </option>
                      <option value="BEGINNER">
                        Beginner
                      </option>
                      <option value="INTERMEDIATE">
                        Intermediate
                      </option>
                      <option value="ADVANCED">
                        Advanced
                      </option>
                    </select>
                  </div>

                  <div className="admin-form-group full">
  <label>Fitness Goal</label>

  <select
    name="goal"
    value={editForm.goal}
    onChange={handleEditChange}
  >
    <option value="">
      Select goal
    </option>

    <option value="WEIGHT_LOSS">
      Weight Loss
    </option>

    <option value="MUSCLE_GAIN">
      Muscle Gain
    </option>

    <option value="MAINTENANCE">
      Maintenance
    </option>
  </select>
</div>

<div className="admin-form-group full">
  <label>Membership Plan</label>

  <select
    name="membershipId"
    value={editForm.membershipId}
    onChange={handleEditChange}
  >
    <option value="">
      No membership
    </option>

    {membershipPlans
      .filter((plan) => plan.active !== false)
      .map((plan) => (
        <option
          key={plan.id}
          value={plan.id}
        >
          {plan.membershipName} - ₹{plan.price}
        </option>
      ))}
  </select>
</div>

                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="admin-btn ghost"
                    onClick={closeMemberModal}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="admin-btn primary"
                    disabled={savingMember}
                  >
                    {savingMember
                      ? "Saving..."
                      : "Save Changes"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      {gymModalOpen && (
        <div className="admin-modal-overlay" onClick={() => setGymModalOpen(false)}>
          <div className="admin-modal edit-modal" onClick={(event) => event.stopPropagation()}>
            <div className="modal-header"><div><span className="section-eyebrow">Location management</span><h2>{editingGym ? "Edit gym location" : "Add gym location"}</h2></div><button className="modal-close" onClick={() => setGymModalOpen(false)}>×</button></div>
            <form onSubmit={saveGym}><div className="form-grid">
              {[ ["gymName", "Gym name"], ["ownerName", "Owner name"], ["address", "Street address"], ["city", "City"], ["phone", "Phone"], ["email", "Email"] ].map(([name, label]) => <div className="admin-form-group" key={name}><label>{label}</label><input required={name === "gymName"} type={name === "email" ? "email" : "text"} name={name} value={gymForm[name] || ""} onChange={(event) => setGymForm({ ...gymForm, [name]: event.target.value })} /></div>)}
              <div className="admin-form-group"><label>Opening time</label><input type="time" name="openingTime" value={gymForm.openingTime || ""} onChange={(event) => setGymForm({ ...gymForm, openingTime: event.target.value })} /></div>
              <div className="admin-form-group"><label>Closing time</label><input type="time" name="closingTime" value={gymForm.closingTime || ""} onChange={(event) => setGymForm({ ...gymForm, closingTime: event.target.value })} /></div>
              <div className="admin-form-group full"><label>Description</label><textarea name="description" value={gymForm.description || ""} onChange={(event) => setGymForm({ ...gymForm, description: event.target.value })} /></div>
            </div><div className="modal-footer"><button type="button" className="admin-btn ghost" onClick={() => setGymModalOpen(false)}>Cancel</button><button type="submit" className="admin-btn primary" disabled={savingGym}>{savingGym ? "Saving..." : editingGym ? "Save changes" : "Add location"}</button></div></form>
          </div>
        </div>
      )}
    </>
  );
}

export default Adminpage;
