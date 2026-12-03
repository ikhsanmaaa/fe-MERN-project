"use client";
import ButtonSuccess from "@/ui/ButtonSuccess/ButtonSuccess";
import Image from "next/image";
import usePayment from "./usePayment";
import { useEffect } from "react";

const Payment = () => {
  const { mutateUpdateOrderStatus, orderId, transactionStatus } = usePayment();

  const isSuccess =
    transactionStatus === "settlement" || transactionStatus === "capture";

  const isFailed =
    transactionStatus === "deny" ||
    transactionStatus === "cancel" ||
    transactionStatus === "expire";

  const isPending = transactionStatus === "pending";

  useEffect(() => {
    if (!orderId || !transactionStatus) return;
    if (isSuccess || isFailed) {
      mutateUpdateOrderStatus({
        orderId,
        transactionStatus,
      });
    }
  }, [orderId, transactionStatus, isSuccess, isFailed, mutateUpdateOrderStatus]);

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-10 p-4">
      <div className="flex flex-col items-center justify-center gap-10">
        <Image
          src="/images/general/logo.png"
          alt="Acara logo"
          width={180}
          height={180}
        />
        <Image
          src={
            isSuccess
              ? "/images/illustration/success.svg"
              : "/images/illustration/pending.svg"
          }
          alt={isSuccess ? "Payment success" : "Payment status"}
          width={300}
          height={300}
        />
      </div>
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-3xl font-bold text-danger-500">
          {isSuccess
            ? `Payment for order ${orderId} succeeded!`
            : isPending
              ? `Payment for order ${orderId} is pending`
              : `Payment for order ${orderId} failed`}
        </h1>
        <p className="text-lg font-medium text-default-600">
          {isSuccess
            ? "Thank you for purchasing your ticket!"
            : isPending
              ? "Complete your payment to confirm your ticket."
              : "Ticket payment could not be completed."}
        </p>
        <ButtonSuccess
          label="Check your transaction"
          pathname={
            orderId ? `/member/transaction/${orderId}` : "/member/transaction"
          }
        />
      </div>
    </div>
  );
};

export default Payment;
