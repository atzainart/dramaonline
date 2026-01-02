export interface Drama {
  bookId: string;
  bookName: string;
  coverWap?: string;
  cover?: string;
  chapterCount: number;
  introduction: string;
  tags?: string[];
  tagV3s?: { tagId: number; tagName: string; tagEnName: string }[];
  score?: number;
}

export interface VideoPath {
  quality: number;
  videoPath: string;
  isDefault: number;
}

export interface CdnItem {
  cdnDomain: string;
  videoPathList: VideoPath[];
}

export interface Episode {
  chapterId: string;
  chapterName: string;
  chapterIndex: number;
  cdnList: CdnItem[];
}

export interface DramaDetailResponse {
  data: {
    book: Drama;
  }
}
