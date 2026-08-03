import { useState } from 'react';
import { Button, Field, Modal, SearchIcon, Select, Tag, type SelectOption } from '@/components/ui';
import { cx } from '@/lib/cx';
import { availableNumberFixtures, countryOptions } from './phoneNumberData';
import type { AvailableNumber } from './phoneNumberTypes';
import styles from './PhoneNumbersPage.module.css';

export interface BuyNumberDialogProps {
  open: boolean;
  onClose: () => void;
  onBuy?: (number: AvailableNumber) => void;
  available?: AvailableNumber[];
  countries?: SelectOption[];
  buying?: boolean;
}

/** Buy Number dialog from the Phone Numbers prototype's fourth frame. */
export function BuyNumberDialog({
  open,
  onClose,
  onBuy,
  available = availableNumberFixtures,
  countries = countryOptions,
  buying = false,
}: BuyNumberDialogProps) {
  const [country, setCountry] = useState(countries[0]?.value ?? '');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(available[0]?.id);

  const matches = available.filter((number) =>
    number.number.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const selected = available.find((number) => number.id === selectedId);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Buy a Phone Number"
      width={500}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={() => selected && onBuy?.(selected)}
            disabled={buying || selected === undefined}
          >
            {buying ? 'Buying…' : 'Buy Number'}
          </Button>
        </>
      }
    >
      <Field label="Country">
        <Select
          options={countries}
          value={country}
          onChange={(event) => setCountry(event.target.value)}
        />
      </Field>

      <div className={styles.availableGroup}>
        <Field label="Available numbers">
          <div className={styles.search}>
            <SearchIcon size={14} className={styles.searchIcon} />
            <input
              className={styles.searchInput}
              type="search"
              placeholder="Search by city or prefix"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </Field>

        <div className={styles.availableList} role="radiogroup" aria-label="Available numbers">
          {matches.map((number, index) => (
            <button
              key={number.id}
              type="button"
              role="radio"
              aria-checked={number.id === selectedId}
              className={cx(
                styles.availableRow,
                number.id === selectedId && styles.availableRowSelected,
                index === matches.length - 1 && styles.availableRowLast,
              )}
              onClick={() => setSelectedId(number.id)}
            >
              <span className={styles.availableNumber}>{number.number}</span>
              <Tag tone={number.id === selectedId ? 'outline' : 'default'}>
                {number.capability === 'voice-whatsapp' ? 'Voice + WhatsApp' : 'Voice'}
              </Tag>
              <span className={styles.availablePrice}>{number.price}</span>
            </button>
          ))}

          {matches.length === 0 ? (
            <p className={styles.availableEmpty}>No numbers match “{query}”.</p>
          ) : null}
        </div>
      </div>
    </Modal>
  );
}
