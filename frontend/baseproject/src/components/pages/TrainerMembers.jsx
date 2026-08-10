import React, { useEffect, useState } from "react";
import {
    getAllUsers,
    getCompletedWorkoutCount,
    getTotalCalories,
    getWorkoutHistory,
    getMyTrainerMembers,
    removeTrainerMember,
    updateMemberFitnessLevel
} from "../../api";

import "../styles/TrainerTools.css";

export default function TrainerMembers() {

    const [m, setM] = useState([]);
    const [select, setSelect] = useState(null);
    const [detail, setDetail] = useState(null);
    const [remove, setRemove] = useState(null);
    const [note, setNote] = useState("");
    const [fitnessLevel, setFitnessLevel] = useState("");

    // =========================
    // LOAD MEMBERS
    // =========================

    const load = async () => {
        try {
            const [assigned, users] = await Promise.all([
                getMyTrainerMembers(),
                getAllUsers()
            ]);

            const people = new Map(
                (users.data || []).map(x => [x.id, x])
            );

            setM(
                (assigned.data || [])
                    .map(x => ({
                        ...x,
                        user: people.get(x.userId)
                    }))
                    .filter(x => x.user)
            );

        } catch (error) {
            console.error(error);
            setNote("Unable to load your members.");
        }
    };

    useEffect(() => {
        load();
    }, []);

    // =========================
    // OPEN MEMBER
    // =========================

    const open = async (x) => {

        setSelect(x);

        setFitnessLevel(
            x.user.fitnessLevel || "BEGINNER"
        );

        setDetail(null);

        const r = await Promise.allSettled([
            getCompletedWorkoutCount(x.userId),
            getTotalCalories(x.userId),
            getWorkoutHistory(x.userId)
        ]);

        setDetail({
            count: r[0].status === "fulfilled"
                ? r[0].value?.data || 0
                : 0,

            calories: r[1].status === "fulfilled"
                ? r[1].value?.data || 0
                : 0,

            history: r[2].status === "fulfilled"
                ? r[2].value?.data || []
                : []
        });
    };

    // =========================
    // REMOVE MEMBER
    // =========================

    const removeMember = async () => {

        try {

            await removeTrainerMember(remove.id);

            setNote("Member removed from your list.");

            setRemove(null);
            setSelect(null);

            load();

        } catch (error) {

            console.error(error);

            setNote(
                "Unable to remove member. Please try again."
            );
        }
    };

    // =========================
    // SAVE FITNESS LEVEL
    // =========================

    const saveFitnessLevel = async () => {

        if (!select) return;

        try {

            await updateMemberFitnessLevel(
                select.id,
                fitnessLevel
            );

            // Update member in the list
            setM(prev =>
                prev.map(member =>
                    member.id === select.id
                        ? {
                            ...member,
                            user: {
                                ...member.user,
                                fitnessLevel: fitnessLevel
                            }
                        }
                        : member
                )
            );

            // Update currently opened member
            setSelect(prev => ({
                ...prev,
                user: {
                    ...prev.user,
                    fitnessLevel: fitnessLevel
                }
            }));

            setNote(
                "Fitness level updated successfully."
            );

        } catch (error) {

            console.error(error);

            setNote(
                error.response?.data?.message ||
                "Unable to update fitness level."
            );
        }
    };

    // =========================
    // PAGE
    // =========================

    return (
        <main className="tt-page">

            <div className="tt-wrap">

                <header>
                    <div>
                        <p>Trainer · My members</p>

                        <h1>
                            Coach your athletes
                        </h1>

                        <span>
                            Open a member to view their health and training information.
                        </span>
                    </div>
                </header>

                {note && (
                    <div className="tr-note">
                        {note}
                    </div>
                )}

                {/* =========================
                    MEMBER LIST
                ========================= */}

                <section className="tt-grid">

                    {m.map(x => (

                        <button
                            className="tt-member"
                            key={x.id}
                            onClick={() => open(x)}
                        >

                            <b>
                                {x.user.firstName?.[0]}
                                {x.user.lastName?.[0]}
                            </b>

                            <div>

                                <strong>
                                    {x.user.firstName} {x.user.lastName}
                                </strong>

                                <span>
                                    {x.user.goal || "Goal not set"}
                                    {" · "}
                                    {x.user.fitnessLevel || "New"}
                                </span>

                            </div>

                            <i>→</i>

                        </button>

                    ))}

                    {!m.length && (
                        <p>
                            No members are assigned to you yet.
                        </p>
                    )}

                </section>

            </div>


            {/* =========================
                MEMBER PROFILE MODAL
            ========================= */}

            {select && (

                <div
                    className="tt-modal-bg"
                    onClick={() => setSelect(null)}
                >

                    <div
                        className="tt-modal"
                        onClick={e => e.stopPropagation()}
                    >

                        <button
                            className="tt-close"
                            onClick={() => setSelect(null)}
                        >
                            ×
                        </button>

                        <p>
                            Member profile
                        </p>

                        <h2>
                            {select.user.firstName}{" "}
                            {select.user.lastName}
                        </h2>


                        {/* =========================
                            MEMBER DETAILS
                        ========================= */}

                        <div className="tt-details">

                            <div>
                                <small>
                                    Email
                                </small>

                                <b>
                                    {select.user.email || "—"}
                                </b>
                            </div>


                            <div>
                                <small>
                                    Age
                                </small>

                                <b>
                                    {select.user.age || "—"}
                                </b>
                            </div>


                            <div>
                                <small>
                                    Goal
                                </small>

                                <b>
                                    {select.user.goal || "—"}
                                </b>
                            </div>


                            {/* =========================
                                FITNESS LEVEL
                            ========================= */}

                            <div>
                                <small>
                                    Fitness level
                                </small>

                                <select
                                    value={fitnessLevel}
                                    onChange={(e) =>
                                        setFitnessLevel(
                                            e.target.value
                                        )
                                    }
                                    className="fitness-level-select"
                                >

                                    <option value="BEGINNER">
                                        BEGINNER
                                    </option>

                                    <option value="INTERMEDIATE">
                                        INTERMEDIATE
                                    </option>

                                    <option value="ADVANCED">
                                        ADVANCED
                                    </option>

                                </select>

                                <button
                                    className="save-fitness-btn"
                                    onClick={saveFitnessLevel}
                                >
                                    Save Fitness Level
                                </button>

                            </div>


                            <div>
                                <small>
                                    Completed workouts
                                </small>

                                <b>
                                    {detail?.count ?? "…"}
                                </b>
                            </div>


                            <div>
                                <small>
                                    Calories burned
                                </small>

                                <b>
                                    {detail?.calories ?? "…"} kcal
                                </b>
                            </div>

                        </div>


                        {/* =========================
                            WORKOUT HISTORY
                        ========================= */}

                        <h3>
                            Workout history
                        </h3>

                        <ul className="tt-history">

                            {detail?.history?.length > 0 ? (

                                detail.history.map(h => (

                                    <li key={h.id}>

                                        <b>
                                            {h.workoutName}
                                        </b>

                                        <span>
                                            {h.completedDate}
                                            {" · "}
                                            {h.caloriesBurned} kcal
                                        </span>

                                    </li>

                                ))

                            ) : (

                                <li>
                                    No workout history.
                                </li>

                            )}

                        </ul>


                        {/* =========================
                            REMOVE MEMBER
                        ========================= */}

                        <button
                            className="danger"
                            onClick={() => setRemove(select)}
                        >
                            Remove Member
                        </button>

                    </div>

                </div>

            )}


            {/* =========================
                REMOVE CONFIRMATION
            ========================= */}

            {remove && (

                <div className="tt-modal-bg">

                    <div className="tt-modal">

                        <p>
                            Member management
                        </p>

                        <h2>
                            Remove Member?
                        </h2>

                        <span>
                            Are you sure you want to remove this
                            member from your trainer list?
                        </span>

                        <div className="card-actions">

                            <button
                                onClick={() => setRemove(null)}
                            >
                                Cancel
                            </button>

                            <button
                                className="danger"
                                onClick={removeMember}
                            >
                                Remove Member
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </main>
    );
}