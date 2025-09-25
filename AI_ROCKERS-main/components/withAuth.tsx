import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function withAuth<P extends object>(
  WrappedComponent: React.ComponentType<P>
) {
  const WithAuth: React.FC<P> = (props) => {
    const router = useRouter();
    const [isVerified, setIsVerified] = useState(false);

    useEffect(() => {
      const verifyUser = async () => {
        try {
          const response = await fetch("/api/user");
          if (!response.ok) {
            router.push("/student-login");
          } else {
            setIsVerified(true);
          }
        } catch (error) {
          router.push("/student-login");
        }
      };

      verifyUser();
    }, [router]);

    if (!isVerified) {
      return null; // Or a loading spinner
    }

    return <WrappedComponent {...props} />;
  };

  return WithAuth;
}
