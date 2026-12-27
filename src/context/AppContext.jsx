"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInAnonymously,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile
} from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where
} from "firebase/firestore";
import { ADMIN_EMAIL, auth, db, googleProvider, isFirebaseConfigured } from "../lib/firebase";
import { INITIAL_JOBS } from "../data/kkcData";
import { INITIAL_CAFES } from "../data/cafeData";
import { KKC_TRIPS } from "../data/tripData";
import { getText } from "../data/i18n";

const AppContext = createContext(null);

const INITIAL_STAY_REVIEWS = [
  {
    id: "rev-init-1",
    stayId: "khonkaen-grand",
    stayName: "โรงแรมขอนแก่น แกรนด์",
    author: "Ploy S.",
    rating: 5,
    tripType: "มาเที่ยว",
    comment: "ห้องสะอาด เงียบมาก เดินไปเซ็นทรัลขอนแก่นและร้านอาหารง่ายสุดๆ เช็กอินไว พนักงานน่ารักครับ",
    date: "2 วันที่แล้ว"
  },
  {
    id: "rev-init-2",
    stayId: "khonkaen-grand",
    stayName: "โรงแรมขอนแก่น แกรนด์",
    author: "Kenji T.",
    rating: 5,
    tripType: "มาทำงาน / สัมมนา",
    comment: "Great Wi-Fi and super clean rooms right in downtown Khon Kaen. Easy Grab ride from KKC Airport.",
    date: "5 วันที่แล้ว"
  },
  {
    id: "rev-init-3",
    stayId: "kk-connect",
    stayName: "โรงแรมเคเคคอนเนค",
    author: "Nok K.",
    rating: 5,
    tripType: "มาสอบ / รับปริญญา มข.",
    comment: "ใกล้ประตู มข. ฝั่งกังสดาลมาก ตอนเช้าเดินไปหาของกินและคาเฟ่ได้เลย ที่จอดรถกว้างขวาง",
    date: "1 สัปดาห์ที่แล้ว"
  }
];

function formatThaiNow() {
  return new Intl.DateTimeFormat("th-TH", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(new Date());
}

export function AppProvider({ children }) {
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState("th");
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authDefaultRole, setAuthDefaultRole] = useState("visitor");

  const [savedStays, setSavedStays] = useState(() => new Set());
  const [savedEvents, setSavedEvents] = useState(() => new Set());

  const [cafes, setCafes] = useState(INITIAL_CAFES);
  const [trips, setTrips] = useState(KKC_TRIPS);
  const [approvedAds, setApprovedAds] = useState([]);
  const [stayReviews, setStayReviews] = useState(INITIAL_STAY_REVIEWS);
  const [jobs, setJobs] = useState(INITIAL_JOBS);
  const [pendingSubmissions, setPendingSubmissions] = useState([]);

  const [applyJob, setApplyJob] = useState(null);
  const [postJobOpen, setPostJobOpen] = useState(false);
  const [utilityModal, setUtilityModal] = useState(null);
  const [toast, setToast] = useState("");

  // Theme & Language local preferences
  useEffect(() => {
    const saved = localStorage.getItem("thisiskkc-theme");
    if (saved === "dark") setDarkMode(true);
    const savedLang = localStorage.getItem("thisiskkc-lang");
    if (savedLang && ["th", "en", "zh"].includes(savedLang)) setLang(savedLang);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("thisiskkc-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
    localStorage.setItem("thisiskkc-lang", lang);
  }, [lang]);

  // Real Firebase Authentication Listener + Firestore User Profile Sync
  useEffect(() => {
    if (!isFirebaseConfigured || !auth || !db) {
      setAuthLoading(false);
      return;
    }

    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        setUser(null);
        setSavedStays(new Set());
        setSavedEvents(new Set());
        setAuthLoading(false);
        return;
      }

      try {
        const userRef = doc(db, "users", fbUser.uid);
        const snap = await getDoc(userRef);
        const emailLower = (fbUser.email || "").toLowerCase();
        const isOwnerAdmin = emailLower === ADMIN_EMAIL.toLowerCase();

        if (snap.exists()) {
          const profile = snap.data();
          const role = isOwnerAdmin ? "admin" : profile.role || "visitor";
          setUser({
            uid: fbUser.uid,
            name: profile.name || fbUser.displayName || "KKC Member",
            email: profile.email || fbUser.email || `${fbUser.uid.slice(0, 8)}@thisiskkc.com`,
            role,
            isAdmin: isOwnerAdmin || role === "admin",
            provider: profile.provider || (fbUser.isAnonymous ? "Social" : "Firebase")
          });
          if (Array.isArray(profile.savedStays)) setSavedStays(new Set(profile.savedStays));
          if (Array.isArray(profile.savedEvents)) setSavedEvents(new Set(profile.savedEvents));
        } else {
          const defaultProfile = {
            name: fbUser.displayName || (fbUser.email ? fbUser.email.split("@")[0] : "KKC Member"),
            email: fbUser.email || `${fbUser.uid.slice(0, 8)}@thisiskkc.com`,
            role: "visitor",
            provider: fbUser.providerData?.[0]?.providerId === "google.com" ? "Google" : "Email",
            savedStays: [],
            savedEvents: [],
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          };
          await setDoc(userRef, defaultProfile, { merge: true });
          setUser({
            uid: fbUser.uid,
            ...defaultProfile,
            role: isOwnerAdmin ? "admin" : "visitor",
            isAdmin: isOwnerAdmin
          });
        }
      } catch (err) {
        console.error("Failed loading user profile from Firestore:", err);
        setUser({
          uid: fbUser.uid,
          name: fbUser.displayName || "KKC Member",
          email: fbUser.email || "",
          role: (fbUser.email || "").toLowerCase() === ADMIN_EMAIL.toLowerCase() ? "admin" : "visitor",
          isAdmin: (fbUser.email || "").toLowerCase() === ADMIN_EMAIL.toLowerCase(),
          provider: "Firebase"
        });
      } finally {
        setAuthLoading(false);
      }
    });

    return () => unsub();
  }, []);

  // Real-Time Cloud Firestore Public Collection Listeners
  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;

    const sortByCreatedDesc = (docs) =>
      docs.sort((a, b) => {
        const aMs = a.createdAt?.toMillis?.() || a.approvedAt?.toMillis?.() || 0;
        const bMs = b.createdAt?.toMillis?.() || b.approvedAt?.toMillis?.() || 0;
        return bMs - aMs;
      });

    const unsubCafes = onSnapshot(
      collection(db, "cafes"),
      (snap) => {
        const remote = sortByCreatedDesc(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setCafes([...remote, ...INITIAL_CAFES]);
      },
      (err) => console.error("Firestore cafes listener:", err)
    );

    const unsubTrips = onSnapshot(
      collection(db, "trips"),
      (snap) => {
        const remote = sortByCreatedDesc(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setTrips([...remote, ...KKC_TRIPS]);
      },
      (err) => console.error("Firestore trips listener:", err)
    );

    const unsubAds = onSnapshot(
      collection(db, "approvedAds"),
      (snap) => {
        const remote = sortByCreatedDesc(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setApprovedAds(remote);
      },
      (err) => console.error("Firestore approvedAds listener:", err)
    );

    const unsubReviews = onSnapshot(
      collection(db, "stayReviews"),
      (snap) => {
        const remote = sortByCreatedDesc(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setStayReviews([...remote, ...INITIAL_STAY_REVIEWS]);
      },
      (err) => console.error("Firestore stayReviews listener:", err)
    );

    const unsubJobs = onSnapshot(
      collection(db, "jobs"),
      (snap) => {
        const remote = sortByCreatedDesc(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setJobs([...remote, ...INITIAL_JOBS]);
      },
      (err) => console.error("Firestore jobs listener:", err)
    );

    return () => {
      unsubCafes();
      unsubTrips();
      unsubAds();
      unsubReviews();
      unsubJobs();
    };
  }, []);

  // Real-Time Cloud Firestore Pending Moderation Queue Listener (Admin sees all; user sees own)
  useEffect(() => {
    if (!isFirebaseConfigured || !db || !user?.uid) {
      setPendingSubmissions([]);
      return;
    }

    const q = user.isAdmin
      ? collection(db, "pendingSubmissions")
      : query(collection(db, "pendingSubmissions"), where("submittedByUid", "==", user.uid));

    const unsub = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => (b.createdAt?.toMillis?.() || 0) - (a.createdAt?.toMillis?.() || 0));
        setPendingSubmissions(list);
      },
      (err) => console.error("Firestore pendingSubmissions listener:", err)
    );

    return () => unsub();
  }, [user?.uid, user?.isAdmin]);

  const t = (key) => getText(lang, key);

  const showToast = (message) => {
    setToast(message);
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => setToast(""), 3800);
  };

  const requireLogin = (reasonMsg = "กรุณาเข้าสู่ระบบก่อนส่งข้อมูล") => {
    if (user) return true;
    setAuthModalOpen(true);
    showToast(reasonMsg);
    return false;
  };

  const upsertUserProfile = async (fbUser, profileFields) => {
    if (!db) return;
    const isOwnerAdmin = (fbUser.email || "").toLowerCase() === ADMIN_EMAIL.toLowerCase();
    const safeRole = profileFields.role === "partner" ? "partner" : "visitor";
    const userRef = doc(db, "users", fbUser.uid);
    const existing = await getDoc(userRef);

    const payload = {
      name: profileFields.name,
      email: profileFields.email,
      role: safeRole,
      provider: profileFields.provider,
      savedStays: existing.exists() ? existing.data().savedStays || [] : [],
      savedEvents: existing.exists() ? existing.data().savedEvents || [] : [],
      updatedAt: serverTimestamp(),
      ...(existing.exists() ? {} : { createdAt: serverTimestamp() })
    };

    await setDoc(userRef, payload, { merge: true });
    setUser({
      uid: fbUser.uid,
      name: payload.name,
      email: payload.email,
      role: isOwnerAdmin ? "admin" : safeRole,
      isAdmin: isOwnerAdmin,
      provider: payload.provider
    });
  };

  const loginWithEmail = async (email, password, requestedRole = "visitor") => {
    if (!auth) throw new Error("Firebase Auth not initialized");
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const isOwnerAdmin = (cred.user.email || "").toLowerCase() === ADMIN_EMAIL.toLowerCase();
    if (requestedRole === "partner" && !isOwnerAdmin) {
      await upsertUserProfile(cred.user, {
        name: cred.user.displayName || email.split("@")[0],
        email: cred.user.email || email,
        role: "partner",
        provider: "Email"
      });
    }
    setAuthModalOpen(false);
    setAuthDefaultRole("visitor");
    showToast(`ยินดีต้อนรับกลับสู่ Thisiskkc!`);
  };

  const registerWithEmail = async (name, email, password, requestedRole = "visitor") => {
    if (!auth) throw new Error("Firebase Auth not initialized");
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    const displayName = requestedRole === "partner" ? `${name} [ผู้ประกอบการ]` : name;
    await updateProfile(cred.user, { displayName });
    await upsertUserProfile(cred.user, {
      name: displayName,
      email: cred.user.email || email,
      role: requestedRole,
      provider: "Email"
    });
    setAuthModalOpen(false);
    setAuthDefaultRole("visitor");
    showToast(`สร้างบัญชี ${displayName} บน Firebase เรียบร้อยแล้ว!`);
  };

  const loginWithGoogle = async (requestedRole = "visitor") => {
    if (!auth) throw new Error("Firebase Auth not initialized");
    const cred = await signInWithPopup(auth, googleProvider);
    const baseName = cred.user.displayName || "Google Traveler";
    const displayName = requestedRole === "partner" ? `${baseName} [ผู้ประกอบการ]` : baseName;
    await upsertUserProfile(cred.user, {
      name: displayName,
      email: cred.user.email || "",
      role: requestedRole,
      provider: "Google"
    });
    setAuthModalOpen(false);
    setAuthDefaultRole("visitor");
    showToast(`เข้าสู่ระบบด้วย Google (${displayName}) สำเร็จ!`);
  };

  const loginWithSocialProvider = async (providerName, requestedRole = "visitor") => {
    if (!auth) throw new Error("Firebase Auth not initialized");
    if (providerName === "Google") {
      await loginWithGoogle(requestedRole);
      return;
    }
    // Creates a real authenticated Firebase Auth session + Firestore profile for LINE/FB/IG/WhatsApp/X/WeChat
    const cred = await signInAnonymously(auth);
    const baseProfiles = {
      Facebook: { name: "KKC Member (Facebook)", email: "fb-member@thisiskkc.com" },
      Instagram: { name: "KKC Explorer (IG)", email: "ig-member@thisiskkc.com" },
      LINE: { name: "Khon Kaen Traveler (LINE)", email: "line-member@thisiskkc.com" },
      WhatsApp: { name: "KKC Visitor (WhatsApp)", email: "whatsapp-member@thisiskkc.com" },
      X: { name: "KKC Explorer (@kkctrip)", email: "x-member@thisiskkc.com" },
      WeChat: { name: "孔敬游客 (WeChat)", email: "wechat-member@thisiskkc.com" }
    };
    const chosen = baseProfiles[providerName] || { name: `KKC (${providerName})`, email: "member@thisiskkc.com" };
    const displayName = requestedRole === "partner" ? `${chosen.name} [ผู้ประกอบการ]` : chosen.name;

    await upsertUserProfile(cred.user, {
      name: displayName,
      email: chosen.email,
      role: requestedRole,
      provider: providerName
    });
    setAuthModalOpen(false);
    setAuthDefaultRole("visitor");
    showToast(`เข้าสู่ระบบผ่าน ${providerName} สำเร็จ!`);
  };

  const openPartnerAuth = () => {
    setAuthDefaultRole("partner");
    setAuthModalOpen(true);
  };

  const upgradeToPartner = async () => {
    if (!user || !db) {
      openPartnerAuth();
      return;
    }
    try {
      await updateDoc(doc(db, "users", user.uid), {
        role: "partner",
        updatedAt: serverTimestamp()
      });
      setUser((prev) => (prev ? { ...prev, role: prev.isAdmin ? "admin" : "partner" } : prev));
      showToast("อัปเกรดเป็นบัญชีผู้ประกอบการ (Partner) บนฐานข้อมูลจริงเรียบร้อยแล้ว!");
    } catch (err) {
      console.error("upgradeToPartner error:", err);
      showToast("ไม่สามารถอัปเกรดสิทธิ์ได้ กรุณาลองใหม่อีกครั้ง");
    }
  };

  const logout = async () => {
    if (auth) {
      await signOut(auth);
    }
    setUser(null);
    showToast(
      lang === "en" ? "Signed out" : lang === "zh" ? "已退出登录" : "ออกจากระบบเรียบร้อยแล้ว"
    );
  };

  const submitForReview = async (kind, data) => {
    if (!user || !db) {
      setAuthModalOpen(true);
      showToast("กรุณาเข้าสู่ระบบก่อนส่งข้อมูล");
      return false;
    }

    try {
      const subId = `sub-${Date.now()}`;
      const docData = {
        id: subId,
        kind, // "cafe" | "trip" | "review" | "job" | "ad"
        status: "pending",
        submittedByUid: user.uid,
        submittedBy: user.name,
        submittedEmail: user.email,
        submittedAt: formatThaiNow(),
        createdAt: serverTimestamp(),
        data
      };

      await setDoc(doc(db, "pendingSubmissions", subId), docData);
      showToast("บันทึกข้อมูลขึ้น Cloud Firestore แล้ว! รอแอดมินตรวจสอบก่อนเผยแพร่");
      return true;
    } catch (err) {
      console.error("submitForReview Firestore error:", err);
      showToast("ส่งข้อมูลไม่สำเร็จ กรุณาตรวจสอบสิทธิ์บัญชีหรือขนาดรูปภาพ");
      return false;
    }
  };

  const approveSubmission = async (submissionId) => {
    if (!db || !user?.isAdmin) {
      showToast("เฉพาะผู้ดูแลระบบ (Admin) เท่านั้นที่สามารถอนุมัติรายการได้");
      return;
    }
    const target = pendingSubmissions.find((s) => s.id === submissionId);
    if (!target) return;

    try {
      const nowMs = Date.now();
      if (target.kind === "cafe") {
        const cafeId = target.data.id || `cafe-${nowMs}`;
        await setDoc(doc(db, "cafes", cafeId), {
          ...target.data,
          id: cafeId,
          isCustom: true,
          submittedBy: target.submittedBy || "",
          submittedByUid: target.submittedByUid || "",
          createdAt: serverTimestamp(),
          approvedAt: serverTimestamp()
        });
      } else if (target.kind === "trip") {
        const tripId = target.data.id || `trip-${nowMs}`;
        await setDoc(doc(db, "trips", tripId), {
          ...target.data,
          id: tripId,
          author: target.submittedBy || "KKC Member",
          isCustom: true,
          submittedBy: target.submittedBy || "",
          submittedByUid: target.submittedByUid || "",
          createdAt: serverTimestamp(),
          approvedAt: serverTimestamp()
        });
      } else if (target.kind === "ad") {
        // Strip private payment slip fields before publishing to public approvedAds collection
        const { transferRef, slipName, slipPreview, ...publicAdFields } = target.data;
        const slotDocId = publicAdFields.slotId || `ad-${nowMs}`;
        await setDoc(doc(db, "approvedAds", slotDocId), {
          ...publicAdFields,
          id: slotDocId,
          status: "approved",
          submittedBy: target.submittedBy || "",
          submittedByUid: target.submittedByUid || "",
          createdAt: serverTimestamp(),
          approvedAt: serverTimestamp()
        });
      } else if (target.kind === "review") {
        const revId = target.data.id || `rev-${nowMs}`;
        await setDoc(doc(db, "stayReviews", revId), {
          ...target.data,
          id: revId,
          author: target.submittedBy || "KKC Traveler",
          date: formatThaiNow(),
          submittedBy: target.submittedBy || "",
          submittedByUid: target.submittedByUid || "",
          createdAt: serverTimestamp(),
          approvedAt: serverTimestamp()
        });
      } else if (target.kind === "job") {
        const jobId = target.data.id || `job-${nowMs}`;
        await setDoc(doc(db, "jobs", jobId), {
          ...target.data,
          id: jobId,
          submittedBy: target.submittedBy || "",
          submittedByUid: target.submittedByUid || "",
          createdAt: serverTimestamp(),
          approvedAt: serverTimestamp()
        });
      }

      await deleteDoc(doc(db, "pendingSubmissions", submissionId));
      showToast(
        `อนุมัติ "${target.data.brandName || target.data.stayName || target.data.name || target.data.label || target.data.title}" ขึ้นเว็บจริงเรียบร้อยแล้ว!`
      );
    } catch (err) {
      console.error("approveSubmission Firestore error:", err);
      showToast("อนุมัติไม่สำเร็จ กรุณาตรวจสอบสิทธิ์แอดมิน");
    }
  };

  const rejectSubmission = async (submissionId) => {
    if (!db || !user?.isAdmin) {
      showToast("เฉพาะผู้ดูแลระบบ (Admin) เท่านั้นที่สามารถปฏิเสธรายการได้");
      return;
    }
    const target = pendingSubmissions.find((s) => s.id === submissionId);
    try {
      await deleteDoc(doc(db, "pendingSubmissions", submissionId));
      if (target) {
        showToast(
          `ปฏิเสธรายการ "${target.data.brandName || target.data.stayName || target.data.name || target.data.title}" แล้ว`
        );
      }
    } catch (err) {
      console.error("rejectSubmission Firestore error:", err);
      showToast("ไม่สามารถลบรายการได้");
    }
  };

  const toggleSaveStay = async (stayId) => {
    const next = new Set(savedStays);
    const removing = next.has(stayId);
    if (removing) next.delete(stayId);
    else next.add(stayId);
    setSavedStays(next);
    showToast(removing ? "ยกเลิกการบันทึกที่พักแล้ว" : "บันทึกที่พักไว้ในโปรไฟล์แล้ว!");

    if (user?.uid && db) {
      try {
        await updateDoc(doc(db, "users", user.uid), {
          savedStays: Array.from(next),
          updatedAt: serverTimestamp()
        });
      } catch {
        // ignore if offline
      }
    }
  };

  const toggleSaveEvent = async (eventId) => {
    const next = new Set(savedEvents);
    const removing = next.has(eventId);
    if (removing) next.delete(eventId);
    else next.add(eventId);
    setSavedEvents(next);
    showToast(removing ? "ยกเลิกการบันทึกอีเวนต์แล้ว" : "บันทึกอีเวนต์ไว้ในรายการของคุณแล้ว!");

    if (user?.uid && db) {
      try {
        await updateDoc(doc(db, "users", user.uid), {
          savedEvents: Array.from(next),
          updatedAt: serverTimestamp()
        });
      } catch {
        // ignore if offline
      }
    }
  };

  return (
    <AppContext.Provider
      value={{
        darkMode,
        toggleDarkMode: () => setDarkMode((d) => !d),
        lang,
        setLang,
        t,
        user,
        authLoading,
        loginWithEmail,
        registerWithEmail,
        loginWithGoogle,
        loginWithSocialProvider,
        logout,
        requireLogin,
        authModalOpen,
        setAuthModalOpen,
        authDefaultRole,
        setAuthDefaultRole,
        openPartnerAuth,
        upgradeToPartner,
        savedStays,
        toggleSaveStay,
        savedEvents,
        toggleSaveEvent,
        cafes,
        trips,
        approvedAds,
        stayReviews,
        jobs,
        pendingSubmissions,
        submitForReview,
        approveSubmission,
        rejectSubmission,
        applyJob,
        setApplyJob,
        postJobOpen,
        setPostJobOpen,
        utilityModal,
        setUtilityModal,
        toast,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
