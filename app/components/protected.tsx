"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Protected({ children }: any) {
  const router = useRouter();
  const [ok, setOk] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      router.push("/login");
    } else {
      setOk(true);
      
    }
  }, []);

  if (!ok) {
    return <p style={{ color: "white", padding: "40px" }}>Loading...</p>;
  }

  return <>{children}</>;
}