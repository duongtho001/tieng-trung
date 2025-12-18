
import { Lesson } from '../types';

export const mockLessons: Lesson[] = [
  {
    id: 'l1',
    title: 'Chào hỏi cơ bản',
    description: 'Những từ vựng quan trọng nhất để bắt đầu cuộc trò chuyện.',
    level: 'HSK1',
    words: [
      { id: 'w1', hanzi: '你', pinyin: 'nǐ', meaning: 'Bạn / Anh / Chị', mnemonics: 'Người đứng bên cạnh (bộ Nhân đứng) đang chào bạn.' },
      { id: 'w2', hanzi: '好', pinyin: 'hǎo', meaning: 'Tốt / Khỏe / Hay', mnemonics: 'Người phụ nữ (Nữ) có con (Tử) là một điều tốt.' },
      { id: 'w3', hanzi: '谢谢', pinyin: 'xièxiè', meaning: 'Cảm ơn', mnemonics: 'Lời nói (bộ Ngôn) được lặp lại để bày tỏ sự trân trọng.' },
      { id: 'w4', hanzi: '不客气', pinyin: 'bù kèqì', meaning: 'Không có chi', mnemonics: 'Khách sáo thì không cần thiết giữa những người bạn.' },
      { id: 'w5', hanzi: '对不起', pinyin: 'duìbùqǐ', meaning: 'Xin lỗi', mnemonics: 'Khi bạn làm sai điều gì đó và muốn sửa lỗi.' },
    ]
  },
  {
    id: 'l2',
    title: 'Gia đình & Bản thân',
    description: 'Học cách giới thiệu bản thân và các thành viên trong gia đình.',
    level: 'HSK1',
    words: [
      { id: 'w6', hanzi: '我', pinyin: 'wǒ', meaning: 'Tôi / Tao / Mình', mnemonics: 'Tay cầm vũ khí bảo vệ bản thân.' },
      { id: 'w7', hanzi: '叫', pinyin: 'jiào', meaning: 'Tên là / Gọi là', mnemonics: 'Dùng miệng (bộ Khẩu) để gọi tên.' },
      { id: 'w8', hanzi: '爸爸', pinyin: 'bàba', meaning: 'Bố / Cha', mnemonics: 'Người đàn ông cầm gậy chỉ dạy cho con.' },
      { id: 'w9', hanzi: '妈妈', pinyin: 'māma', meaning: 'Mẹ', mnemonics: 'Người phụ nữ (Nữ) hiền từ như con ngựa (Mã).' },
      { id: 'w10', hanzi: '家', pinyin: 'jiā', meaning: 'Nhà / Gia đình', mnemonics: 'Mái nhà có con heo (Trư) ở dưới - biểu tượng của sự no đủ.' },
    ]
  }
];
