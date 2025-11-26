import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface Transaction {
  id: string;
  type: "credit" | "debit";
  category: string;
  description: string;
  amount: number;
  date: string;
}

interface BankContextType {
  balance: number;
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, "id" | "date">) => void;
}

const BankContext = createContext<BankContextType | undefined>(undefined);

export const BankProvider = ({ children }: { children: ReactNode }) => {
  const [balance, setBalance] = useState(() => {
    const saved = localStorage.getItem("bankBalance");
    return saved ? parseFloat(saved) : 2847.5;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem("bankTransactions");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: "1",
            type: "credit" as const,
            category: "Transferência",
            description: "Transferência de João Silva",
            amount: 500.0,
            date: new Date("2025-11-23").toISOString(),
          },
          {
            id: "2",
            type: "debit" as const,
            category: "Pagamento",
            description: "Mercado XYZ",
            amount: 152.3,
            date: new Date("2025-11-22").toISOString(),
          },
          {
            id: "3",
            type: "debit" as const,
            category: "Conta",
            description: "Conta de Luz",
            amount: 234.76,
            date: new Date("2025-11-20").toISOString(),
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem("bankBalance", balance.toString());
  }, [balance]);

  useEffect(() => {
    localStorage.setItem("bankTransactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction: Omit<Transaction, "id" | "date">) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
      date: new Date().toISOString(),
    };

    setTransactions((prev) => [newTransaction, ...prev]);

    if (transaction.type === "credit") {
      setBalance((prev) => prev + transaction.amount);
    } else {
      setBalance((prev) => prev - transaction.amount);
    }
  };

  return (
    <BankContext.Provider value={{ balance, transactions, addTransaction }}>
      {children}
    </BankContext.Provider>
  );
};

export const useBank = () => {
  const context = useContext(BankContext);
  if (!context) {
    throw new Error("useBank must be used within BankProvider");
  }
  return context;
};
