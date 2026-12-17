import { CardSection, TextField } from "~components";
import { SCHOOL_PROFILES_TABLE, SchoolProfileField } from "~services";

import { BANK_DETAILS_CARD_COPY } from "./BankDetailsCard.constants";
import type { BankDetailsCardProps } from "./BankDetailsCard.types";

// Where families send bank transfers. No format checks: a value may still be a [placeholder].
export const BankDetailsCard = (props: BankDetailsCardProps) => {
  const { schoolId, details } = props;
  const { bankName, bankCode, bankBranch, bankBranchCode, bankAccountName, bankAccountNumber } = details;

  return (
    <CardSection title={BANK_DETAILS_CARD_COPY.title} description={BANK_DETAILS_CARD_COPY.description}>
      <TextField
        label={BANK_DETAILS_CARD_COPY.bankName}
        tableName={SCHOOL_PROFILES_TABLE}
        rowId={schoolId}
        field={SchoolProfileField.BankName}
        effectiveValue={bankName}
        placeholder={BANK_DETAILS_CARD_COPY.bankNamePlaceholder}
      />
      <TextField
        label={BANK_DETAILS_CARD_COPY.bankCode}
        tableName={SCHOOL_PROFILES_TABLE}
        rowId={schoolId}
        field={SchoolProfileField.BankCode}
        effectiveValue={bankCode}
        placeholder={BANK_DETAILS_CARD_COPY.bankCodePlaceholder}
      />
      <TextField
        label={BANK_DETAILS_CARD_COPY.branch}
        tableName={SCHOOL_PROFILES_TABLE}
        rowId={schoolId}
        field={SchoolProfileField.BankBranch}
        effectiveValue={bankBranch}
        placeholder={BANK_DETAILS_CARD_COPY.branchPlaceholder}
      />
      <TextField
        label={BANK_DETAILS_CARD_COPY.branchCode}
        tableName={SCHOOL_PROFILES_TABLE}
        rowId={schoolId}
        field={SchoolProfileField.BankBranchCode}
        effectiveValue={bankBranchCode}
        placeholder={BANK_DETAILS_CARD_COPY.branchCodePlaceholder}
      />
      <TextField
        label={BANK_DETAILS_CARD_COPY.accountName}
        tableName={SCHOOL_PROFILES_TABLE}
        rowId={schoolId}
        field={SchoolProfileField.BankAccountName}
        effectiveValue={bankAccountName}
        placeholder={BANK_DETAILS_CARD_COPY.accountNamePlaceholder}
      />
      <TextField
        label={BANK_DETAILS_CARD_COPY.accountNumber}
        tableName={SCHOOL_PROFILES_TABLE}
        rowId={schoolId}
        field={SchoolProfileField.BankAccountNumber}
        effectiveValue={bankAccountNumber}
        placeholder={BANK_DETAILS_CARD_COPY.accountNumberPlaceholder}
      />
    </CardSection>
  );
};
