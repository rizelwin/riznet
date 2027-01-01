
'use client';

import { useState, useTransition, type FormEvent } from 'react';

import {
  createRewardItem,
  updateRewardItem,
  deleteRewardItem,
  addRewardCodes,
  getRewardCodeInventory,
} from '@/lib/actions/reward-actions';

type Reward = {
  id: string;
  title: string;
  description: string | null;
  reward_type: string;
  image_url: string | null;
  file_path: string | null;
  brand?: string | null;
  platform?: string | null;
  region?: string | null;
  denomination?: string | null;
  redemption_instructions?: string | null;
  quantity: number;
  is_active: boolean;
  starts_at: string | null;
  ends_at: string | null;
  created_at?: string;
};

type InventoryItem = {
  id: string;
  reward_id: string;
  status: string;
  expires_at: string | null;
  created_at: string;
};

const emptyForm = {
  title: '',
  description: '',
  reward_type: 'voucher',
  brand: '',
  platform: '',
  region: '',
  denomination: '',
  redemption_instructions: '',
  image_url: '',
  file_path: '',
  quantity: 0,
  is_active: false,
  starts_at: '',
  ends_at: '',
};

const categories = [
  'voucher',
  'gift_card',
  'game_code',
  'topup',
  'subscription',
  'software_license',
  'app_code',
  'apk',
  'digital',
  'other',
];

export default function RewardsDashboardClient({
  initialRewards,
  initialError = '',
}: {
  initialRewards: Reward[];
  initialError?: string;
}) {
  const [rewards, setRewards] = useState(initialRewards);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [codes, setCodes] = useState('');
  const [selectedReward, setSelectedReward] = useState('');

  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [inventoryReward, setInventoryReward] = useState('');

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [message, setMessage] = useState(initialError);

  const [isPending, startTransition] = useTransition();

  const availableCount = inventory.filter(
    item => item.status === 'available'
  ).length;

  const claimedCount = inventory.filter(
    item => item.status === 'claimed'
  ).length;

  const reservedCount = inventory.filter(
    item => item.status === 'reserved'
  ).length;

  const filteredRewards = rewards.filter(reward => {
    const matchesSearch =
      reward.title.toLowerCase().includes(search.toLowerCase()) ||
      reward.reward_type.toLowerCase().includes(search.toLowerCase()) ||
      (reward.brand ?? '').toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === 'all' ||
      (filter === 'active' && reward.is_active) ||
      (filter === 'inactive' && !reward.is_active);

    return matchesSearch && matchesFilter;
  });

  function updateField(
    key: keyof typeof emptyForm,
    value: string | number | boolean
  ) {
    setForm(previous => ({
      ...previous,
      [key]: value,
    }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  function editReward(reward: Reward) {
    setEditingId(reward.id);

    setForm({
      title: reward.title,
      description: reward.description ?? '',
      reward_type: reward.reward_type,
      brand: reward.brand ?? '',
      platform: reward.platform ?? '',
      region: reward.region ?? '',
      denomination: reward.denomination ?? '',
      redemption_instructions:
        reward.redemption_instructions ?? '',
      image_url: reward.image_url ?? '',
      file_path: reward.file_path ?? '',
      quantity: reward.quantity,
      is_active: reward.is_active,
      starts_at: reward.starts_at
        ? reward.starts_at.slice(0, 16)
        : '',
      ends_at: reward.ends_at
        ? reward.ends_at.slice(0, 16)
        : '',
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('');

    const payload = {
      ...form,
      starts_at: form.starts_at
        ? new Date(form.starts_at).toISOString()
        : null,
      ends_at: form.ends_at
        ? new Date(form.ends_at).toISOString()
        : null,
    };

    startTransition(async () => {
      const result = editingId
        ? await updateRewardItem(editingId, payload)
        : await createRewardItem(payload);

      setMessage(result.message ?? '');

      if (result.success) {
        if (editingId) {
          setRewards(previous =>
            previous.map(item =>
              item.id === editingId
                ? { ...item, ...payload }
                : item
            )
          );
        } else {
          window.location.reload();
          return;
        }

        resetForm();
      }
    });
  }

  async function handleDelete(id: string) {
    if (!window.confirm(
      'Hapus hadiah ini beserta inventaris kode yang terkait?'
    )) return;

    startTransition(async () => {
      const result = await deleteRewardItem(id);
      setMessage(result.message ?? '');

      if (result.success) {
        setRewards(previous =>
          previous.filter(item => item.id !== id)
        );
        setInventory([]);
      }
    });
  }

  async function handleAddCodes(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsedCodes = [
      ...new Set(
        codes
          .split(/\r?\n/)
          .map(code => code.trim())
          .filter(Boolean)
      ),
    ];

    if (!selectedReward || parsedCodes.length === 0) {
      setMessage('Pilih hadiah dan masukkan kode redeem.');
      return;
    }

    startTransition(async () => {
      const result = await addRewardCodes({
        reward_id: selectedReward,
        codes: parsedCodes,
      });

      setMessage(result.message ?? '');

      if (result.success) {
        setCodes('');
        await loadInventory(selectedReward);
      }
    });
  }

  async function loadInventory(rewardId: string) {
    setInventoryReward(rewardId);

    const result = await getRewardCodeInventory(rewardId);

    if (result.success) {
      setInventory((result.data ?? []) as InventoryItem[]);
    } else {
      setInventory([]);
      setMessage(result.message ?? 'Gagal memuat inventaris.');
    }
  }

  const inputClass =
    'w-full rounded-xl border border-white/10 bg-[#091d19] px-4 py-3 text-sm text-white outline-none focus:border-emerald-400';

  const labelClass =
    'mb-2 block text-sm font-semibold text-emerald-50/80';

  return (
    <main className="min-h-screen bg-[#071510] px-4 py-7 text-white sm:px-7 lg:px-10">
      <div className="mx-auto max-w-7xl">

        <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-2xl font-black tracking-tight">
              RIZNET <span className="text-emerald-400">REWARDS</span>
            </p>
            <p className="mt-1 text-sm text-emerald-100/50">
              Universal Digital Rewards Management
            </p>
          </div>

          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-xs font-bold text-emerald-300">
            ADMIN PANEL
          </span>
        </header>

        {message && (
          <div
            role="status"
            className="mb-6 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-300"
          >
            {message}
          </div>
        )}

        <section className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            {
              title: 'Total Hadiah',
              value: rewards.length,
              icon: '🎁',
            },
            {
              title: 'Hadiah Aktif',
              value: rewards.filter(item => item.is_active).length,
              icon: '🟢',
            },
            {
              title: 'Total Stok',
              value: rewards.reduce(
                (sum, item) => sum + item.quantity,
                0
              ),
              icon: '📦',
            },
            {
              title: 'Kategori',
              value: new Set(
                rewards.map(item => item.reward_type)
              ).size,
              icon: '🗂️',
            },
          ].map(item => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-[#10251d] p-5"
            >
              <div className="text-2xl">{item.icon}</div>
              <p className="mt-4 text-2xl font-black">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-emerald-100/50">
                {item.title}
              </p>
            </div>
          ))}
        </section>

        <section className="mb-8 rounded-3xl border border-white/10 bg-[#10251d] p-5 sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold tracking-widest text-emerald-400">
                REWARD BUILDER
              </p>
              <h2 className="mt-2 text-xl font-black">
                {editingId ? 'Edit Hadiah' : 'Tambah Hadiah Baru'}
              </h2>
            </div>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-white/10 px-4 py-2 text-sm"
              >
                Batal edit
              </button>
            )}
          </div>

          <form onSubmit={handleSave} className="space-y-5">

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Nama hadiah *</label>
                <input
                  required
                  minLength={2}
                  maxLength={150}
                  className={inputClass}
                  placeholder="Contoh: Google Play Gift Card"
                  value={form.title}
                  onChange={e => updateField('title', e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass}>Kategori hadiah *</label>
                <input
                  required
                  list="reward-categories"
                  className={inputClass}
                  placeholder="Pilih atau ketik kategori baru"
                  value={form.reward_type}
                  onChange={e =>
                    updateField('reward_type', e.target.value)
                  }
                />

                <datalist id="reward-categories">
                  {categories.map(category => (
                    <option key={category} value={category} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className={labelClass}>Brand / Merek</label>
                <input
                  className={inputClass}
                  placeholder="Contoh: Google, Moonton"
                  value={form.brand}
                  onChange={e => updateField('brand', e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass}>Platform</label>
                <input
                  className={inputClass}
                  placeholder="Android, iOS, PC, Universal"
                  value={form.platform}
                  onChange={e =>
                    updateField('platform', e.target.value)
                  }
                />
              </div>

              <div>
                <label className={labelClass}>Region / Negara</label>
                <input
                  className={inputClass}
                  placeholder="ID, US, Global"
                  value={form.region}
                  onChange={e => updateField('region', e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass}>Nominal / Variasi</label>
                <input
                  className={inputClass}
                  placeholder="Rp50.000, 100 Diamonds, 1 Month"
                  value={form.denomination}
                  onChange={e =>
                    updateField('denomination', e.target.value)
                  }
                />
              </div>

              <div>
                <label className={labelClass}>Jumlah stok</label>
                <input
                  type="number"
                  min={0}
                  max={100000}
                  required
                  className={inputClass}
                  value={form.quantity}
                  onChange={e =>
                    updateField('quantity', Number(e.target.value))
                  }
                />
              </div>

              <div>
                <label className={labelClass}>URL gambar</label>
                <input
                  type="url"
                  className={inputClass}
                  placeholder="https://..."
                  value={form.image_url}
                  onChange={e =>
                    updateField('image_url', e.target.value)
                  }
                />
              </div>

              <div>
                <label className={labelClass}>File path hadiah</label>
                <input
                  className={inputClass}
                  placeholder="Storage path (bukan URL publik)"
                  value={form.file_path}
                  onChange={e =>
                    updateField('file_path', e.target.value)
                  }
                />
              </div>

              <div>
                <label className={labelClass}>Mulai berlaku</label>
                <input
                  type="datetime-local"
                  className={inputClass}
                  value={form.starts_at}
                  onChange={e =>
                    updateField('starts_at', e.target.value)
                  }
                />
              </div>

              <div>
                <label className={labelClass}>Berakhir</label>
                <input
                  type="datetime-local"
                  className={inputClass}
                  value={form.ends_at}
                  onChange={e =>
                    updateField('ends_at', e.target.value)
                  }
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Deskripsi hadiah</label>
              <textarea
                rows={3}
                maxLength={2000}
                className={inputClass}
                value={form.description}
                onChange={e =>
                  updateField('description', e.target.value)
                }
                placeholder="Informasi lengkap mengenai hadiah..."
              />
            </div>

            <div>
              <label className={labelClass}>
                Instruksi penukaran
              </label>
              <textarea
                rows={3}
                maxLength={2000}
                className={inputClass}
                value={form.redemption_instructions}
                onChange={e =>
                  updateField(
                    'redemption_instructions',
                    e.target.value
                  )
                }
                placeholder="Petunjuk penggunaan kode..."
              />
            </div>

            <label className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#091d19] p-4">
              <input
                type="checkbox"
                checked={form.is_active}
                onChange={e =>
                  updateField('is_active', e.target.checked)
                }
                className="h-5 w-5 accent-emerald-400"
              />
              <span className="text-sm font-semibold">
                Aktifkan hadiah
              </span>
            </label>

            <button
              type="submit"
              disabled={isPending}
              className="w-full rounded-xl bg-emerald-400 px-5 py-4 font-black text-[#06251c] transition hover:bg-emerald-300 disabled:opacity-50"
            >
              {isPending
                ? 'Memproses...'
                : editingId
                  ? 'Simpan Perubahan Hadiah'
                  : 'Tambah Hadiah Baru'}
            </button>
          </form>
        </section>

        <section className="mb-8 rounded-3xl border border-emerald-400/20 bg-[#10251d] p-5 sm:p-7">
          <p className="text-xs font-bold tracking-widest text-emerald-400">
            UNIVERSAL CODE IMPORT
          </p>

          <h2 className="mt-2 text-xl font-black">
            Import Kode Redeem Massal
          </h2>

          <p className="mt-2 text-sm leading-6 text-emerald-100/50">
            Masukkan kode yang sah dan kamu miliki.
            Satu baris untuk satu kode. Maksimal 500 kode per impor.
          </p>

          <form onSubmit={handleAddCodes} className="mt-6 space-y-4">
            <div>
              <label className={labelClass}>Pilih produk hadiah</label>
              <select
                required
                className={inputClass}
                value={selectedReward}
                onChange={e => setSelectedReward(e.target.value)}
              >
                <option value="">Pilih hadiah...</option>
                {rewards.map(reward => (
                  <option key={reward.id} value={reward.id}>
                    {reward.title} ({reward.reward_type})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>
                Daftar kode redeem
              </label>
              <textarea
                required
                rows={8}
                className={`${inputClass} font-mono`}
                placeholder={'CODE-ABC-123\nCODE-DEF-456\nCODE-GHI-789'}
                value={codes}
                onChange={e => setCodes(e.target.value)}
              />
              <p className="mt-2 text-xs text-emerald-100/40">
                {codes.split(/\r?\n/).filter(x => x.trim()).length}
                {' '}baris kode terdeteksi.
              </p>
            </div>

            <button
              disabled={isPending || !selectedReward || !codes.trim()}
              className="w-full rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-4 font-bold text-emerald-300 hover:bg-emerald-400/20 disabled:opacity-40"
            >
              {isPending ? 'Mengimpor...' : 'Import Semua Kode'}
            </button>
          </form>
        </section>

        <section className="mb-8 rounded-3xl border border-white/10 bg-[#10251d] p-5 sm:p-7">
          <div className="mb-6">
            <p className="text-xs font-bold tracking-widest text-emerald-400">
              PRODUCT INVENTORY
            </p>
            <h2 className="mt-2 text-xl font-black">
              Katalog Semua Hadiah
            </h2>
          </div>

          <div className="mb-5 grid gap-3 sm:grid-cols-2">
            <input
              className={inputClass}
              placeholder="Cari nama, brand, kategori..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            <select
              className={inputClass}
              value={filter}
              onChange={e => setFilter(e.target.value)}
            >
              <option value="all">Semua hadiah</option>
              <option value="active">Aktif</option>
              <option value="inactive">Nonaktif</option>
            </select>
          </div>

          <div className="space-y-3">
            {filteredRewards.map(reward => (
              <article
                key={reward.id}
                className="rounded-2xl border border-white/10 bg-[#091d19] p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 gap-3">
                    {reward.image_url ? (
                      <img
                        src={reward.image_url}
                        alt=""
                        className="h-16 w-16 rounded-xl object-cover"
                      />
                    ) : (
                      <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-emerald-400/10 text-2xl">
                        🎁
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="font-bold">{reward.title}</h3>
                      <p className="mt-1 text-xs text-emerald-300">
                        {reward.reward_type}
                      </p>
                      <p className="mt-1 text-xs text-white/40">
                        {reward.brand || 'Tanpa brand'} ·{' '}
                        {reward.platform || 'Semua platform'}
                      </p>
                      <p className="mt-1 text-xs text-white/50">
                        Stok: {reward.quantity}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      reward.is_active
                        ? 'bg-emerald-400/10 text-emerald-300'
                        : 'bg-white/10 text-white/50'
                    }`}
                  >
                    {reward.is_active ? 'AKTIF' : 'NONAKTIF'}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => editReward(reward)}
                    className="rounded-lg border border-emerald-400/30 px-3 py-2 text-xs font-bold text-emerald-300"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedReward(reward.id);
                      setInventoryReward(reward.id);
                      loadInventory(reward.id);
                    }}
                    className="rounded-lg border border-white/10 px-3 py-2 text-xs"
                  >
                    Inventaris kode
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(reward.id)}
                    disabled={isPending}
                    className="rounded-lg border border-red-400/20 px-3 py-2 text-xs text-red-300"
                  >
                    Hapus
                  </button>
                </div>
              </article>
            ))}

            {filteredRewards.length === 0 && (
              <p className="py-10 text-center text-sm text-white/40">
                Belum ada hadiah ditemukan.
              </p>
            )}
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-[#10251d] p-5 sm:p-7">
          <p className="text-xs font-bold tracking-widest text-emerald-400">
            REDEEM CODE INVENTORY
          </p>

          <h2 className="mt-2 text-xl font-black">
            Inventaris Kode
          </h2>

          <select
            className={`${inputClass} mt-5`}
            value={inventoryReward}
            onChange={e => loadInventory(e.target.value)}
          >
            <option value="">Pilih hadiah...</option>
            {rewards.map(reward => (
              <option key={reward.id} value={reward.id}>
                {reward.title}
              </option>
            ))}
          </select>

          {inventoryReward && (
            <>
              <div className="mt-5 grid grid-cols-3 gap-2">
                {[
                  { title: 'Available', count: availableCount },
                  { title: 'Reserved', count: reservedCount },
                  { title: 'Claimed', count: claimedCount },
                ].map(item => (
                  <div
                    key={item.title}
                    className="rounded-xl bg-[#091d19] p-3 text-center"
                  >
                    <p className="text-xl font-black">
                      {item.count}
                    </p>
                    <p className="mt-1 text-xs text-white/40">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="text-emerald-300">
                    <tr className="border-b border-white/10">
                      <th className="p-3">ID</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Dibuat</th>
                      <th className="p-3">Kedaluwarsa</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inventory.map(item => (
                      <tr
                        key={item.id}
                        className="border-b border-white/5"
                      >
                        <td className="max-w-24 truncate p-3 font-mono">
                          {item.id.slice(0, 8)}
                        </td>
                        <td className="p-3">{item.status}</td>
                        <td className="p-3">
                          {new Date(item.created_at).toLocaleDateString('id-ID')}
                        </td>
                        <td className="p-3">
                          {item.expires_at
                            ? new Date(item.expires_at).toLocaleDateString('id-ID')
                            : 'Tidak ditentukan'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {inventory.length === 0 && (
                  <p className="py-8 text-center text-white/40">
                    Belum ada kode dalam inventaris ini.
                  </p>
                )}
              </div>
            </>
          )}
        </section>

        <footer className="py-8 text-center text-xs text-white/30">
          RizNet Universal Rewards Manager · Admin System
        </footer>
      </div>
    </main>
  );
}
