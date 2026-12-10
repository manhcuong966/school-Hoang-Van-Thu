import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Compass,
  Drum,
  Droplets,
  Flame,
  RotateCcw,
  Search,
  Shirt,
  Sparkles,
  Trees,
  Users,
  X,
} from 'lucide-react';
import {
  ETHNIC_54_GROUPS,
  ETHNIC_COSTUMES_SHOWCASE,
  EthnicGroupInfo,
  LOLO_DOSSIER_SECTIONS,
} from '../data/ethnic54Data';
import { OutfitId } from '../types/game';
import { soundEngine } from '../utils/sound';

export type EthnicExhibitionTab = 'groups' | 'costumes' | 'lolo_dossier' | 'experience';

interface EthnicExhibitionModalProps {
  isOpen: boolean;
  onClose: () => void;
  hasFullAccess: boolean;
  alreadyRewardedToday: boolean;
  onCompleteFestivalReward: () => void;
  equippedOutfit: OutfitId;
  onEquipEthnicOutfit: (outfitId: OutfitId) => void;
}

type FamilyFilter =
  | 'all'
  | 'lang_son'
  | 'Tày - Thái'
  | 'Mông - Dao'
  | 'Việt - Mường'
  | 'Môn - Khơ Me'
  | 'Nam Đảo'
  | 'Tạng - Miến'
  | 'Ka Đai / Hán';

const FAMILY_FILTERS: Array<{ id: FamilyFilter; label: string }> = [
  { id: 'all', label: 'Tất cả (54)' },
  { id: 'lang_son', label: 'Có mặt tại Lạng Sơn' },
  { id: 'Tạng - Miến', label: 'Tạng - Miến' },
  { id: 'Tày - Thái', label: 'Tày - Thái' },
  { id: 'Mông - Dao', label: 'Mông - Dao' },
  { id: 'Việt - Mường', label: 'Việt - Mường' },
  { id: 'Môn - Khơ Me', label: 'Môn - Khơ Me' },
  { id: 'Nam Đảo', label: 'Nam Đảo' },
  { id: 'Ka Đai / Hán', label: 'Ka Đai / Hán' },
];

const OFFERING_OPTIONS: Array<{ id: string; label: string; isTraditional: boolean }> = [
  { id: 'chicken', label: 'Gà trống lễ', isTraditional: true },
  { id: 'corn_wine', label: 'Rượu ngô men lá', isTraditional: true },
  { id: 'birthday_cake', label: 'Bánh kem sinh nhật', isTraditional: false },
  { id: 'incense_paper', label: 'Hương & Giấy bản', isTraditional: true },
  { id: 'herbal_water', label: 'Bát nước lá thơm', isTraditional: true },
  { id: 'soda', label: 'Nước ngọt có ga', isTraditional: false },
];

const VILLAGE_BLESS_SPOTS: Array<{ id: string; label: string; x: number; y: number }> = [
  { id: 'gate', label: 'Cổng Bản', x: 58, y: 122 },
  { id: 'earth_house', label: 'Nhà Trình Tường', x: 158, y: 102 },
  { id: 'courtyard', label: 'Sân Giữa Bản', x: 268, y: 126 },
  { id: 'sacred_forest', label: 'Khu Rừng Thiêng', x: 374, y: 94 },
];

export const EthnicExhibitionModal: React.FC<EthnicExhibitionModalProps> = ({
  isOpen,
  onClose,
  hasFullAccess,
  alreadyRewardedToday,
  onCompleteFestivalReward,
  equippedOutfit,
  onEquipEthnicOutfit,
}) => {
  const [activeTab, setActiveTab] = useState<EthnicExhibitionTab>('groups');
  const [searchQuery, setSearchQuery] = useState('');
  const [familyFilter, setFamilyFilter] = useState<FamilyFilter>('all');
  const [selectedGroup, setSelectedGroup] = useState<EthnicGroupInfo>(
    () => ETHNIC_54_GROUPS.find((g) => g.featured) || ETHNIC_54_GROUPS[0]
  );

  // Interactive Lô Lô Village Washing Festival experience state
  const [ritualStep, setRitualStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [gateBuilt, setGateBuilt] = useState(false);
  const [pickedOfferings, setPickedOfferings] = useState<string[]>([]);
  const [offeringFeedback, setOfferingFeedback] = useState<string | null>(null);
  const [drumStrikes, setDrumStrikes] = useState(0);
  const [drumPulse, setDrumPulse] = useState(false);
  const [blessedSpots, setBlessedSpots] = useState<string[]>([]);
  const [festivalCompleted, setFestivalCompleted] = useState(false);

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ETHNIC_54_GROUPS.filter((g) => {
      if (familyFilter === 'lang_son' && !g.inLangSon) return false;
      if (familyFilter === 'Ka Đai / Hán' && g.languageFamily !== 'Ka Đai' && g.languageFamily !== 'Hán') {
        return false;
      }
      if (
        familyFilter !== 'all' &&
        familyFilter !== 'lang_son' &&
        familyFilter !== 'Ka Đai / Hán' &&
        g.languageFamily !== familyFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        g.name.toLowerCase().includes(q) ||
        g.mainRegion.toLowerCase().includes(q) ||
        g.languageFamily.toLowerCase().includes(q) ||
        g.highlight.toLowerCase().includes(q)
      );
    });
  }, [familyFilter, searchQuery]);

  if (!isOpen) return null;

  const loloGroup = ETHNIC_54_GROUPS.find((g) => g.featured) || ETHNIC_54_GROUPS[41];

  const handleToggleOffering = (id: string) => {
    setOfferingFeedback(null);
    setPickedOfferings((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleVerifyOfferings = () => {
    const traditionalIds = OFFERING_OPTIONS.filter((o) => o.isTraditional).map((o) => o.id);
    const hasWrong = pickedOfferings.some((id) => !traditionalIds.includes(id));
    if (hasWrong) {
      setOfferingFeedback(
        'Trong mâm lễ truyền thống Lô Lô không dùng bánh kem hay nước ngọt đóng chai. Hãy chọn đúng 4 lễ vật cổ truyền!'
      );
      return;
    }
    if (pickedOfferings.length < traditionalIds.length) {
      setOfferingFeedback(
        `Đã chọn ${pickedOfferings.length}/4 lễ vật truyền thống. Hãy chọn đủ cả Gà trống, Rượu ngô, Hương & Giấy bản và Bát nước lá thơm.`
      );
      return;
    }
    soundEngine.playCoin();
    setOfferingFeedback(null);
    setRitualStep(3);
  };

  const handleStrikeDrum = () => {
    soundEngine.playBronzeDrum();
    setDrumPulse(true);
    window.setTimeout(() => setDrumPulse(false), 260);
    setDrumStrikes((prev) => {
      const next = prev + 1;
      if (next >= 4) {
        window.setTimeout(() => setRitualStep(4), 450);
      }
      return next;
    });
  };

  const handleBlessSpot = (spotId: string) => {
    if (blessedSpots.includes(spotId)) return;
    soundEngine.playWaterBlessing();
    const next = [...blessedSpots, spotId];
    setBlessedSpots(next);
    if (next.length >= VILLAGE_BLESS_SPOTS.length) {
      window.setTimeout(() => setRitualStep(5), 500);
    }
  };

  const handleFinishFestival = () => {
    soundEngine.playLevelUp();
    setFestivalCompleted(true);
    onCompleteFestivalReward();
  };

  const handleResetExperience = () => {
    setRitualStep(1);
    setGateBuilt(false);
    setPickedOfferings([]);
    setOfferingFeedback(null);
    setDrumStrikes(0);
    setDrumPulse(false);
    setBlessedSpots([]);
    setFestivalCompleted(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-3 sm:p-5">
      <div className="w-full max-w-5xl max-h-[92vh] bg-slate-900 border border-amber-600/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Brocade geometric top accent bar (Lô Lô patchwork colors) */}
        <div className="h-2 w-full flex shrink-0">
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 h-full"
              style={{
                backgroundColor: ['#b91c1c', '#f59e0b', '#047857', '#1d4ed8', '#eab308', '#be123c'][
                  i % 6
                ],
              }}
            />
          ))}
        </div>

        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-rose-950 border border-rose-500/40 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-amber-400" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base sm:text-lg font-bold text-white truncate">
                Không Gian Trưng Bày 54 Dân Tộc · Điểm Nhấn Lễ Hội Lô Lô
              </h2>
              <p className="text-xs text-slate-400 truncate">
                Khám phá đại gia đình 54 dân tộc Việt Nam &amp; trải nghiệm trực tiếp Lễ hội Rửa làng (Lô Chư Hô)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold shrink-0"
          >
            <X className="w-4 h-4" />
            <span>Đóng</span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-5 py-2.5 bg-slate-950/60 border-b border-slate-800 flex items-center gap-2 overflow-x-auto shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('groups')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'groups'
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>54 Dân Tộc Việt Nam</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('costumes')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'costumes'
                ? 'bg-sky-500 text-slate-950'
                : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300'
            }`}
          >
            <Shirt className="w-3.5 h-3.5" />
            <span>Trang Phục Dân Tộc</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('lolo_dossier')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'lolo_dossier'
                ? 'bg-rose-600 text-white'
                : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Giới Thiệu Đặc Biệt: Lô Lô &amp; Lễ Rửa Làng</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('experience')}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTab === 'experience'
                ? 'bg-emerald-500 text-slate-950'
                : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Trải Nghiệm Lễ Hội Rửa Làng</span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* TAB 1: 54 ETHNIC GROUPS */}
          {activeTab === 'groups' && (
            <div className="space-y-4">
              {/* Spotlight Banner for Lô Lô */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-950/90 via-slate-950 to-amber-950/80 border border-amber-500/40 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                    Chuyên Đề Trọng Tâm · Ngữ Văn 8 &amp; Văn Hóa Vùng Cao
                  </p>
                  <h3 className="font-display text-lg font-bold text-white">
                    42. Dân tộc Lô Lô — Lễ Hội Rửa Làng (Lô Chư Hô)
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                    {loloGroup.highlight} {loloGroup.cultureDetail}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setActiveTab('lolo_dossier')}
                    className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-semibold whitespace-nowrap"
                  >
                    Đọc hồ sơ Lô Lô
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('experience')}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold whitespace-nowrap"
                  >
                    Trải nghiệm Lễ Rửa Làng
                  </button>
                </div>
              </div>

              {/* Search & Filter Row */}
              <div className="space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Tìm theo tên dân tộc, tỉnh thành (Lạng Sơn, Hà Giang, Tây Nguyên...)..."
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 focus:border-amber-500 focus:outline-none text-xs text-white placeholder:text-slate-500"
                    />
                  </div>
                  <p className="text-xs text-slate-400 font-mono-nums shrink-0">
                    Hiển thị <span className="text-white font-bold">{filteredGroups.length}</span> / 54 dân tộc
                  </p>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {FAMILY_FILTERS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFamilyFilter(f.id)}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                        familyFilter === f.id
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Master-detail grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                {/* List */}
                <div className="lg:col-span-7 max-h-[360px] overflow-y-auto pr-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {filteredGroups.map((group) => {
                    const isSelected = selectedGroup.order === group.order;
                    return (
                      <button
                        key={group.order}
                        type="button"
                        onClick={() => setSelectedGroup(group)}
                        className={`p-3 rounded-xl border text-left transition-colors ${
                          isSelected
                            ? 'bg-amber-500/15 border-amber-400'
                            : group.featured
                              ? 'bg-rose-950/35 border-rose-500/40 hover:border-rose-400'
                              : 'bg-slate-950 border-slate-800 hover:border-slate-600'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-display font-bold text-sm text-white">
                            <span className="font-mono-nums text-amber-400 mr-1.5">
                              {String(group.order).padStart(2, '0')}.
                            </span>
                            {group.name}
                          </span>
                          {group.featured && (
                            <span className="text-[10px] font-bold text-rose-300 uppercase shrink-0">
                              Tiêu điểm
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 truncate">
                          {group.languageFamily}
                          {group.inLangSon ? ' · Có ở Lạng Sơn' : ''}
                        </p>
                      </button>
                    );
                  })}

                  {filteredGroups.length === 0 && (
                    <div className="col-span-full py-10 text-center text-xs text-slate-400 bg-slate-950 rounded-xl border border-slate-800">
                      Không tìm thấy dân tộc nào phù hợp từ khóa "{searchQuery}".
                    </div>
                  )}
                </div>

                {/* Selected Detail Card */}
                <div className="lg:col-span-5 p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3.5">
                  <div>
                    <p className="text-[11px] font-mono-nums text-amber-400 font-semibold">
                      Dân tộc thứ {selectedGroup.order} / 54 · Nhóm {selectedGroup.languageFamily}
                    </p>
                    <h4 className="font-display text-xl font-bold text-white mt-0.5">
                      {selectedGroup.name}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1 flex items-start gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                      <span>Địa bàn chính: {selectedGroup.mainRegion}</span>
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                    <p className="text-[11px] font-semibold text-amber-300">Nét nổi bật</p>
                    <p className="text-xs text-slate-200 leading-relaxed">{selectedGroup.highlight}</p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                    <p className="text-[11px] font-semibold text-emerald-300">Văn hóa &amp; Lễ hội</p>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {selectedGroup.cultureDetail}
                    </p>
                  </div>

                  {selectedGroup.inLangSon && (
                    <p className="text-xs text-lime-400 font-medium">
                      Dân tộc anh em cùng sinh sống tại tỉnh Lạng Sơn quê hương Trường THCS Hoàng Văn Thụ.
                    </p>
                  )}

                  <div className="pt-1 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab('costumes')}
                      className="w-full py-2 px-3 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 text-sky-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Shirt className="w-3.5 h-3.5" />
                      <span>Xem Trang Phục Dân Tộc</span>
                    </button>
                    {selectedGroup.featured && (
                      <>
                        <button
                          type="button"
                          onClick={() => setActiveTab('lolo_dossier')}
                          className="flex-1 py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold"
                        >
                          Xem bài giới thiệu Lô Lô
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveTab('experience')}
                          className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold"
                        >
                          Trải nghiệm Lễ hội
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 1B: ETHNIC COSTUMES SHOWCASE & 3D TRY-ON */}
          {activeTab === 'costumes' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-950/90 via-slate-950 to-indigo-950/80 border border-sky-500/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                    Sắc Màu Thổ Cẩm · Di Sản Thủ Công Truyền Thống
                  </p>
                  <h3 className="font-display text-lg font-bold text-white">
                    Bộ Sưu Tập Trang Phục Các Dân Tộc Việt Nam
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                    Từ kỹ thuật nhuộm chàm xứ Lạng của người Tày - Nùng, vẽ sáp ong trên vải lanh của người H’Mông đến nghệ thuật ghép vải đa sắc của người Lô Lô. Học sinh 8A3 có thể mặc thử miễn phí trực tiếp lên nhân vật 3D.
                  </p>
                </div>
                {!hasFullAccess && (
                  <p className="text-xs text-amber-300 font-medium shrink-0 max-w-xs">
                    Đăng nhập tên học sinh lớp 8A3 để mặc trang phục dân tộc lên nhân vật 3D.
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ETHNIC_COSTUMES_SHOWCASE.map((item) => {
                  const [primary, secondary, accent] = item.palette;
                  const isEquipped = item.outfitId ? equippedOutfit === item.outfitId : false;

                  return (
                    <div
                      key={item.id}
                      className={`p-4 rounded-2xl bg-slate-950 border flex flex-col justify-between space-y-3 ${
                        isEquipped ? 'border-emerald-400' : 'border-slate-800'
                      }`}
                    >
                      <div className="space-y-3">
                        {/* Stylized geometric ethnic costume & textile motif preview */}
                        <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-900/90 p-2.5">
                          <svg
                            viewBox="0 0 240 100"
                            className="w-full h-24"
                            aria-label={`Minh họa trang phục ${item.ethnicName}`}
                          >
                            <rect x="0" y="0" width="240" height="100" rx="8" fill="#020617" />
                            {/* Left textile pattern band */}
                            {Array.from({ length: 5 }).map((_, idx) => {
                              const y = idx * 20;
                              return (
                                <g key={idx}>
                                  <polygon
                                    points={`8,${y + 2} 28,${y + 10} 8,${y + 18}`}
                                    fill={idx % 2 === 0 ? secondary : accent}
                                    opacity={0.9}
                                  />
                                  <polygon
                                    points={`232,${y + 2} 212,${y + 10} 232,${y + 18}`}
                                    fill={idx % 2 === 0 ? accent : secondary}
                                    opacity={0.9}
                                  />
                                </g>
                              );
                            })}

                            {/* Traditional tunic silhouette */}
                            <path
                              d="M 88 22 L 106 16 L 120 24 L 134 16 L 152 22 L 170 42 L 158 52 L 148 42 L 154 88 L 86 88 L 92 42 L 82 52 L 70 42 Z"
                              fill={primary}
                              stroke={secondary}
                              strokeWidth="2.5"
                            />
                            {/* Diagonal / chest trim */}
                            <line
                              x1="106"
                              y1="17"
                              x2="132"
                              y2="46"
                              stroke={accent}
                              strokeWidth="3"
                            />
                            <line
                              x1="92"
                              y1="56"
                              x2="148"
                              y2="56"
                              stroke={secondary}
                              strokeWidth="4"
                            />
                            {/* Silver button / coin ornaments */}
                            <circle cx="112" cy="30" r="2.6" fill="#f8fafc" />
                            <circle cx="120" cy="35" r="2.6" fill="#f8fafc" />
                            <circle cx="128" cy="40" r="2.6" fill="#f8fafc" />
                            {/* Lower embroidered hem */}
                            <rect x="87" y="76" width="66" height="11" fill={secondary} opacity="0.9" />
                            <polygon points="98,87 106,77 114,87" fill={accent} />
                            <polygon points="114,87 122,77 130,87" fill={accent} />
                            <polygon points="130,87 138,77 146,87" fill={accent} />
                          </svg>
                        </div>

                        <div className="space-y-1">
                          <p className="text-[11px] font-semibold text-sky-400">{item.ethnicName}</p>
                          <h4 className="font-display text-base font-bold text-white">
                            {item.costumeName}
                          </h4>
                          <p className="text-[11px] text-slate-400">{item.region}</p>
                        </div>

                        <div className="space-y-2 text-xs">
                          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 space-y-0.5">
                            <p className="text-[11px] font-semibold text-amber-300">
                              Hoa văn &amp; Chất liệu
                            </p>
                            <p className="text-slate-300 leading-relaxed">{item.motifs}</p>
                          </div>
                          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 space-y-0.5">
                            <p className="text-[11px] font-semibold text-emerald-300">
                              Ý nghĩa văn hóa
                            </p>
                            <p className="text-slate-300 leading-relaxed">{item.culturalMeaning}</p>
                          </div>
                        </div>
                      </div>

                      <div className="pt-1">
                        {item.outfitId ? (
                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.playCoin();
                              onEquipEthnicOutfit(item.outfitId!);
                            }}
                            className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                              isEquipped
                                ? 'bg-emerald-500/20 border border-emerald-400 text-emerald-300'
                                : 'bg-sky-500 hover:bg-sky-400 text-slate-950'
                            }`}
                          >
                            {isEquipped ? (
                              <>
                                <CheckCircle2 className="w-4 h-4" />
                                <span>Đang mặc trên nhân vật 3D</span>
                              </>
                            ) : (
                              <>
                                <Shirt className="w-4 h-4" />
                                <span>Mặc lên nhân vật 3D (Miễn phí)</span>
                              </>
                            )}
                          </button>
                        ) : (
                          <div className="w-full py-2 px-3 rounded-xl bg-slate-900 border border-slate-800 text-center text-[11px] text-slate-400">
                            Hiện vật trưng bày văn hóa tại triển lãm
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: LÔ LÔ SPECIAL EXHIBITION DOSSIER */}
          {activeTab === 'lolo_dossier' && (
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-gradient-to-br from-rose-950/90 via-slate-950 to-slate-900 border border-rose-500/40 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-amber-400">
                      Trưng Bày Trọng Điểm · Văn Hóa Dân Tộc Lô Lô
                    </p>
                    <h3 className="font-display text-2xl font-bold text-white mt-0.5">
                      Lễ Hội Rửa Làng Của Người Lô Lô
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('experience')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Vào Trải Nghiệm Thực Tế</span>
                  </button>
                </div>

                {/* Patchwork SVG motif representing Lô Lô traditional brocade */}
                <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 p-2.5">
                  <svg
                    viewBox="0 0 600 44"
                    className="w-full h-9"
                    aria-label="Họa tiết ghép vải thổ cẩm Lô Lô"
                  >
                    {Array.from({ length: 15 }).map((_, i) => {
                      const x = i * 40;
                      const colors = ['#dc2626', '#f59e0b', '#10b981', '#2563eb', '#f43f5e'];
                      return (
                        <g key={i}>
                          <polygon
                            points={`${x},44 ${x + 20},4 ${x + 40},44`}
                            fill={colors[i % colors.length]}
                            opacity={0.85}
                          />
                          <polygon
                            points={`${x + 10},44 ${x + 20},20 ${x + 30},44`}
                            fill="#0f172a"
                          />
                          <circle cx={x + 20} cy={34} r={3.5} fill="#fde047" />
                        </g>
                      );
                    })}
                  </svg>
                  <p className="text-[11px] text-slate-400 text-center mt-1">
                    Mô phỏng họa tiết ghép mảnh vải tam giác đa sắc trên trang phục phụ nữ Lô Lô Hoa &amp; Lô Lô Đen
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {LOLO_DOSSIER_SECTIONS.map((sec) => (
                  <div
                    key={sec.id}
                    className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-2">
                      <p className="text-[11px] font-mono-nums font-bold text-amber-400">
                        {sec.kicker}
                      </p>
                      <h4 className="font-display text-base font-bold text-white">{sec.title}</h4>
                      <p className="text-xs text-slate-300 leading-relaxed">{sec.content}</p>
                    </div>
                    <ul className="space-y-2 pt-2 border-t border-slate-800/80">
                      {sec.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <span className="w-1.5 h-1.5 rounded-xs bg-rose-400 mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-white">
                    Trải nghiệm hóa thân vào nghi thức Lễ hội Rửa làng Lô Lô
                  </p>
                  <p className="text-xs text-slate-400">
                    Tự tay dựng cổng thiêng, chọn lễ vật, đánh trống đồng cổ và cùng Ma Cỏ vẩy nước lá thơm cầu bình an (+25.000đ mỗi ngày cho học sinh 8A3).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('experience')}
                  className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs whitespace-nowrap shrink-0"
                >
                  Bắt đầu Trải nghiệm
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: INTERACTIVE LÔ LÔ VILLAGE WASHING FESTIVAL EXPERIENCE */}
          {activeTab === 'experience' && (
            <div className="space-y-4">
              {/* Stepper Progress */}
              <div className="grid grid-cols-5 gap-2">
                {[
                  { step: 1, label: 'Dựng Cổng' },
                  { step: 2, label: 'Mâm Lễ Vật' },
                  { step: 3, label: 'Trống Đồng' },
                  { step: 4, label: 'Vẩy Nước Thơm' },
                  { step: 5, label: 'Buộc Chỉ Đỏ' },
                ].map((s) => {
                  const done = festivalCompleted || ritualStep > s.step;
                  const current = !festivalCompleted && ritualStep === s.step;
                  return (
                    <div
                      key={s.step}
                      className={`p-2 rounded-xl border text-center ${
                        done
                          ? 'bg-emerald-950/60 border-emerald-500/60 text-emerald-300'
                          : current
                            ? 'bg-amber-500/15 border-amber-400 text-amber-300'
                            : 'bg-slate-950 border-slate-800 text-slate-500'
                      }`}
                    >
                      <p className="font-mono-nums text-[10px] font-bold">Bước {s.step}</p>
                      <p className="text-[11px] font-semibold truncate mt-0.5">{s.label}</p>
                    </div>
                  );
                })}
              </div>

              {/* Illustrated Interactive Village Canvas (SVG) */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3 relative overflow-hidden">
                <svg
                  viewBox="0 0 460 170"
                  className="w-full h-44 sm:h-52 rounded-xl bg-gradient-to-b from-slate-900 via-emerald-950/50 to-stone-900"
                >
                  {/* Rocky plateau mountains */}
                  <polygon points="0,120 75,34 150,120" fill="#1e293b" />
                  <polygon points="105,125 205,22 300,125" fill="#334155" />
                  <polygon points="245,122 365,30 460,122" fill="#1e293b" />
                  {/* Ground */}
                  <rect x="0" y="116" width="460" height="54" fill="#3f2e21" />
                  <path d="M 35 148 Q 220 122 420 144" stroke="#a8a29e" strokeWidth="10" fill="none" opacity="0.45" />

                  {/* Lô Lô Rammed-Earth House (Nhà trình tường) */}
                  <rect x="132" y="78" width="54" height="42" fill="#b45309" rx="2" />
                  <polygon points="124,80 159,54 194,80" fill="#57534e" />
                  <rect x="152" y="96" width="14" height="24" fill="#451a03" />

                  {/* Sacred Forest Tree */}
                  <rect x="369" y="82" width="10" height="38" fill="#78350f" />
                  <circle cx="374" cy="72" r="22" fill="#15803d" />
                  <circle cx="358" cy="80" r="14" fill="#166534" />
                  <circle cx="390" cy="80" r="14" fill="#166534" />

                  {/* Village Sacred Gate (Step 1) */}
                  {gateBuilt ? (
                    <g>
                      <line x1="42" y1="74" x2="42" y2="124" stroke="#854d0e" strokeWidth="5" />
                      <line x1="78" y1="74" x2="78" y2="124" stroke="#854d0e" strokeWidth="5" />
                      <path d="M 38 76 Q 60 60 82 76" stroke="#22c55e" strokeWidth="7" fill="none" />
                      <circle cx="48" cy="70" r="4" fill="#ef4444" />
                      <circle cx="72" cy="70" r="4" fill="#eab308" />
                    </g>
                  ) : (
                    <rect
                      x="42"
                      y="82"
                      width="36"
                      height="38"
                      fill="none"
                      stroke="#64748b"
                      strokeDasharray="4 4"
                    />
                  )}

                  {/* Offering Tray (Step 2+) */}
                  {ritualStep >= 2 && (
                    <g>
                      <ellipse cx="268" cy="126" rx="18" ry="6" fill="#d97706" />
                      {ritualStep >= 3 && (
                        <>
                          <circle cx="262" cy="122" r="3.5" fill="#fde047" />
                          <circle cx="272" cy="121" r="3" fill="#e2e8f0" />
                          <line x1="268" y1="114" x2="268" y2="122" stroke="#f87171" strokeWidth="2" />
                        </>
                      )}
                    </g>
                  )}

                  {/* Bronze Drum Pair (Step 3+) */}
                  {ritualStep >= 3 && (
                    <g>
                      <rect x="214" y="102" width="18" height="20" rx="3" fill="#ca8a04" />
                      <ellipse cx="223" cy="102" rx="9" ry="3.5" fill="#fde047" />
                      {drumPulse && (
                        <circle
                          cx="223"
                          cy="102"
                          r="22"
                          fill="none"
                          stroke="#fde047"
                          strokeWidth="2"
                          opacity="0.85"
                        />
                      )}
                    </g>
                  )}

                  {/* Clickable Water Cleansing Hotspots in Step 4 */}
                  {VILLAGE_BLESS_SPOTS.map((spot) => {
                    const isBlessed = blessedSpots.includes(spot.id);
                    if (ritualStep < 4 && !festivalCompleted) return null;
                    return (
                      <g key={spot.id}>
                        <circle
                          cx={spot.x}
                          cy={spot.y}
                          r={isBlessed ? 15 : 12}
                          fill={isBlessed ? '#06b6d4' : '#f59e0b'}
                          opacity={isBlessed ? 0.35 : 0.75}
                        />
                        <circle
                          cx={spot.x}
                          cy={spot.y}
                          r={5}
                          fill={isBlessed ? '#22d3ee' : '#fef08a'}
                        />
                      </g>
                    );
                  })}

                  {/* Festive Glow when Completed */}
                  {festivalCompleted && (
                    <text
                      x="230"
                      y="28"
                      textAnchor="middle"
                      fill="#fde047"
                      fontSize="13"
                      fontWeight="bold"
                    >
                      Bản Làng Lô Lô Đã Thanh Sạch &amp; Bình An!
                    </text>
                  )}
                </svg>
              </div>

              {/* Active Step Interactive Panel */}
              {!festivalCompleted ? (
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                  {ritualStep === 1 && (
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <Trees className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-display text-base font-bold text-white">
                            Bước 1: Dựng Cổng Cành Cây Thiêng Đầu Bản
                          </h4>
                          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                            Trước khi làm lễ, dân bản cùng nhau dựng cổng bằng cành cây xanh, lá gai và bùa gỗ tại lối vào bản để báo hiệu ngày kiêng cữ, ngăn tà khí xâm nhập.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playGoodDeed();
                          setGateBuilt(true);
                          window.setTimeout(() => setRitualStep(2), 450);
                        }}
                        className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs"
                      >
                        Dựng cổng lá gai &amp; cành cây thiêng
                      </button>
                    </div>
                  )}

                  {ritualStep === 2 && (
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <Flame className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-display text-base font-bold text-white">
                            Bước 2: Sắp Mâm Lễ Vật Cổ Truyền Dâng Thần Rừng, Thần Đất
                          </h4>
                          <p className="text-xs text-slate-300 mt-1">
                            Hãy chọn đúng <strong>4 lễ vật truyền thống</strong> của người Lô Lô (tránh chọn đồ hiện đại không phù hợp nghi lễ).
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {OFFERING_OPTIONS.map((opt) => {
                          const picked = pickedOfferings.includes(opt.id);
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => handleToggleOffering(opt.id)}
                              className={`px-3 py-2.5 rounded-xl border text-left text-xs font-semibold flex items-center justify-between gap-2 transition-colors ${
                                picked
                                  ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                                  : 'bg-slate-900 border-slate-800 hover:border-slate-600 text-slate-200'
                              }`}
                            >
                              <span>{opt.label}</span>
                              {picked && <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                            </button>
                          );
                        })}
                      </div>

                      {offeringFeedback && (
                        <p className="text-xs text-rose-300 font-medium">{offeringFeedback}</p>
                      )}

                      <button
                        type="button"
                        onClick={handleVerifyOfferings}
                        className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs"
                      >
                        Kiểm tra &amp; Dâng mâm lễ ({pickedOfferings.length} đã chọn)
                      </button>
                    </div>
                  )}

                  {ritualStep === 3 && (
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <Drum className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-display text-base font-bold text-white">
                            Bước 3: Đánh 4 Hồi Trống Đồng Cổ Gọi Thần Linh Chứng Giám
                          </h4>
                          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                            Tiếng trống đồng đực - cái vang vọng núi rừng Cao nguyên đá là sợi dây linh thiêng mời tổ tiên và thần rừng về phù hộ bản làng.
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={handleStrikeDrum}
                          disabled={drumStrikes >= 4}
                          className={`px-6 py-3 rounded-xl font-bold text-sm transition-transform active:scale-95 ${
                            drumStrikes >= 4
                              ? 'bg-emerald-500 text-slate-950'
                              : 'bg-yellow-500 hover:bg-yellow-400 text-slate-950'
                          }`}
                        >
                          Đánh Trống Đồng ({Math.min(4, drumStrikes)}/4 hồi)
                        </button>
                        <div className="flex items-center gap-1.5">
                          {[1, 2, 3, 4].map((n) => (
                            <span
                              key={n}
                              className={`w-3 h-3 rounded-full ${
                                drumStrikes >= n ? 'bg-yellow-400' : 'bg-slate-800'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {ritualStep === 4 && (
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <Droplets className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-display text-base font-bold text-white">
                            Bước 4: Theo Chân "Ma Cỏ" Vẩy Nước Lá Thơm Rửa Sạch Bản Làng
                          </h4>
                          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                            Các thanh niên hóa trang "Ma Cỏ" quấn đầy cỏ xanh vừa nhảy múa vừa dùng cành lá nhúng nước thơm vẩy khắp ngõ xóm. Hãy bấm vẩy nước vào đủ 4 điểm dưới đây:
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {VILLAGE_BLESS_SPOTS.map((spot) => {
                          const done = blessedSpots.includes(spot.id);
                          return (
                            <button
                              key={spot.id}
                              type="button"
                              onClick={() => handleBlessSpot(spot.id)}
                              disabled={done}
                              className={`px-3 py-2.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                                done
                                  ? 'bg-cyan-950/70 border-cyan-500 text-cyan-300'
                                  : 'bg-slate-900 hover:bg-cyan-500/20 border-slate-700 hover:border-cyan-400 text-white'
                              }`}
                            >
                              {done ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                              ) : (
                                <Droplets className="w-3.5 h-3.5 text-amber-400" />
                              )}
                              <span>{spot.label}</span>
                            </button>
                          );
                        })}
                      </div>
                      <p className="text-[11px] font-mono-nums text-cyan-300">
                        Tiến độ thanh tẩy bản làng: {blessedSpots.length} / {VILLAGE_BLESS_SPOTS.length} khu vực
                      </p>
                    </div>
                  )}

                  {ritualStep === 5 && (
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <Award className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-display text-base font-bold text-white">
                            Bước 5: Buộc Chỉ Đỏ Cổ Tay &amp; Thụ Lộc Chung Vui Bản Làng
                          </h4>
                          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                            Kết thúc nghi thức rửa làng, thầy cúng và bà con buộc sợi chỉ đỏ cầu may mắn lên cổ tay nhau và cùng quây quần thụ lộc, chúc nhau mùa màng bội thu.
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleFinishFestival}
                        className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs"
                      >
                        Buộc chỉ đỏ bình an &amp; Hoàn thành Lễ Hội
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-500/50 text-center space-y-3">
                  <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="font-display text-xl font-bold text-white">
                    Hoàn Thành Trải Nghiệm Lễ Hội Rửa Làng Lô Lô!
                  </h4>
                  <p className="text-xs text-slate-300 max-w-xl mx-auto leading-relaxed">
                    {!hasFullAccess
                      ? 'Bạn đã hoàn thành trọn vẹn 5 nghi thức Lễ hội Rửa làng Lô Lô ở Chế độ Khách Tham Quan. Hãy đăng nhập tên học sinh lớp 8A3 để nhận thưởng xu & XP hằng ngày!'
                      : alreadyRewardedToday
                        ? 'Bạn đã nhận phần thưởng Lễ hội Rửa làng hôm nay rồi — vẫn có thể trải nghiệm lại không giới hạn để ôn bài Ngữ Văn 8!'
                        : 'Chúc mừng bạn đã nhận thưởng trải nghiệm văn hóa hôm nay: +25.000đ, +60 XP và +35 Điểm Người Tốt!'}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={handleResetExperience}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Trải nghiệm lại</span>
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold"
                    >
                      Quay lại Trường 3D
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
