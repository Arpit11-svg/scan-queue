import { useEffect, useState, useCallback } from "react";
import businessService from "../services/business.service.js";
import authService from "../services/auth.service.js";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";
import DashboardHeader from "./dashboard/DashboardHeader.jsx";
import QueueStats from "./dashboard/QueueStats.jsx";
import QueueEntries from "./dashboard/QueueEntries.jsx";
import ActiveCustomerPanel from "./dashboard/ActiveCustomerPanel.jsx";

function Dashboard() {
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);
  const [queueEntries, setQueueEntries] = useState([]);
  const [callingNext, setCallingNext] = useState(false);
  const [queueStats, setQueueStats] = useState({
    waiting: 0,
    called: 0,
    served: 0,
  });
  const [activeCustomer, setActiveCustomer] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [leaving, setLeaving] = useState(false);
  const [serving, setServing] = useState(false);

  const navigate = useNavigate();

  const fetchQueueEntries = useCallback(async () => {
    try {
      const entries = await businessService.getQueueEntries();
      setQueueStats(entries.data.stats);
      setQueueEntries(entries.data.customers);
    } catch (error) {
      console.error("Error fetching queue entries:", error);
    }
  }, []);

  const fetchActiveCustomer = useCallback(async () => {
    try {
      const customer = await businessService.getActiveCustomer();
      setActiveCustomer(customer.data);
    } catch (error) {
      console.error("Error fetching active customer:", error);
    }
  }, []);

  const cancelActiveCustomer = useCallback(async () => {
    setLeaving(true);
    try {
      await businessService.cancelActiveCustomer(activeCustomer.id);

      alert("Customer cancelled successfully.");
    } catch (error) {
      alert(error.message || "Unable to cancel customer.");
    } finally {
      setLeaving(false);
    }
  }, [activeCustomer]);

  const logout = async () => {
    try {
      await authService.logout();
      setBusiness(null);
      navigate("/login");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  const handleCallNext = async () => {
    try {
      setCallingNext(true);

      const response = await businessService.callNextCustomer();
      await fetchActiveCustomer();
      alert(`Customer called: ${response.data.name}`);
    } catch (error) {
      alert(
        error.response?.data?.message || "Unable to call the next customer.",
      );
    } finally {
      setCallingNext(false);
    }
  };

  const handleMarkServed = async () => {
    if (!activeCustomer || serving) return;

    try {
      setServing(true);

      await businessService.markCustomerServed(activeCustomer.id);

      setActiveCustomer(null);
    } catch (error) {
      console.error(
        "Error marking customer as served:",
        error.response?.data?.message || error.message,
      );
    } finally {
      setServing(false);
    }
  };

  useEffect(() => {
    const fetchBusinessProfile = async () => {
      try {
        const businessData = await businessService.getProfile();
        setBusiness(businessData.business);
      } catch (error) {
        console.error("Error fetching business data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinessProfile();
  }, []);

  useEffect(() => {
    fetchQueueEntries();
    fetchActiveCustomer();

    //we are connecting backend server, not to any endpoint(remove endpoint). so that we can listen to all events from backend server.
    const socket = io(
      import.meta.env.VITE_API_BASE_URL.replace("/api/v1", ""),
      {
        withCredentials: true,
      },
    );

    // any time the queue is updated, we will fetch the latest queue entries
    socket.on("queueUpdated", fetchQueueEntries);

    socket.on("customerOnTheWay", fetchActiveCustomer);

    socket.on("customerServed", fetchQueueEntries);

    // Cleanup
    return () => {
      socket.off("queueUpdated", fetchQueueEntries);
      socket.off("customerOnTheWay", fetchActiveCustomer);
      socket.off("customerServed", fetchQueueEntries);
      socket.disconnect();
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, [fetchQueueEntries, fetchActiveCustomer]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-sm font-medium text-slate-500">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-10">
      <DashboardHeader
        business={business}
        logout={logout}
        navigate={navigate}
      />
      <QueueStats queueStats={queueStats} currentTime={currentTime} />
      <QueueEntries queueEntries={queueEntries} />
      <ActiveCustomerPanel
        activeCustomer={activeCustomer}
        callingNext={callingNext}
        handleCallNext={handleCallNext}
        handleMarkServed={handleMarkServed}
        cancelActiveCustomer={cancelActiveCustomer}
        queueEntries={queueEntries}
        serving={serving}
        leaving={leaving}
      />
    </div>
  );
}

export default Dashboard;
