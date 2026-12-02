import { expect, it } from 'vitest'
import { normalizeRecentSearches } from '../entities/recentSearches'

it('최근 검색어는 앞뒤 공백과 중복을 없애고 가장 최근 다섯 개까지 보존한다', () => {
  expect(normalizeRecentSearches([' 구운몽 ', '', '홍길동', 9, '구운몽', '연기', '첫 작품', '다섯째', '지난 기록'])).toEqual([
    '구운몽', '홍길동', '연기', '첫 작품', '다섯째',
  ])
  expect(normalizeRecentSearches({ query: '구운몽' })).toEqual([])
})
