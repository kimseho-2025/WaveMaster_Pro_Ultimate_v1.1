/**
 * WaveMaster Pro Ultimate v2.0
 * Phase 3: SNS 감성 분석 프롬프트 시스템
 * 
 * 목표:
 * 1. 그록 AI 최적화 프롬프트
 * 2. 시간가중 신뢰도
 * 3. 정크 필터링
 * 4. 확률 계산
 */

const SNSPromptGenerator = {
    /**
     * 2차 프롬프트 생성 (그록 AI용)
     * 
     * 핵심: SNS 감성 분석 + 확률 계산
     */
    generate2ndPrompt: function(analysis, userPosition) {
        const hasPosition = userPosition && userPosition.shares > 0;
        
        const prompt = `# 투자 가이드 요청 (Grok AI 최적화)

## 📊 기술적 분석 요약

**종목**: ${analysis.symbol}
**시장**: ${analysis.market}
**현재가**: ${analysis.currentPrice}원
**분석 기간**: ${analysis.dataPoints}개 데이터

### 핵심 지표
- RSI(14): ${analysis.rsi.value} (${analysis.rsi.signal})
- MACD: ${analysis.macd.signal}
- 볼린저밴드: ${analysis.bollinger.percentB}% (${analysis.bollinger.signal})
- 엘리어트 파동: ${analysis.elliott.wave} (신뢰도 ${analysis.elliott.confidence}%)
- 피보나치: ${analysis.fibonacci.level} 근처
- 코스톨라니: ${analysis.kostolany.phase} (${analysis.kostolany.phaseLabel})

${hasPosition ? `
## 💼 현재 포지션

- **진입가**: ${analysis.entryPrice}원
- **진입일**: ${userPosition.entryDate}
- **보유 주식**: ${userPosition.shares}주
- **투자금**: ${userPosition.investmentAmount}원
- **현재 평가**: ${userPosition.currentValue}원
- **손익**: ${userPosition.profitLoss}원 (${userPosition.returnRate}%)
- **목표 기간**: ${userPosition.holdingPeriod}
` : `
## 💼 신규 진입 검토

- **투자 예정**: ${userPosition.investmentAmount}원
- **목표 기간**: ${userPosition.holdingPeriod}
`}

---

## 🎯 요청사항 (중요!)

아래 형식을 **정확히** 준수하여 답변해주세요.

### 1. SNS 감성 분석 (필수!)

다음 플랫폼에서 "${analysis.symbol}" 관련 게시물을 분석하세요:

#### Twitter/X 분석
- **검색 기간**: 최근 24시간
- **필터링**: 
  * 리트윗 10개 이상 게시물만
  * 팔로워 1000명 이상 계정만
  * 광고/스팸 제외
- **분석 항목**:
  * 총 언급 수
  * 감성 분류 (강세/약세/중립)
  * 주요 키워드 TOP 5
  * 영향력 있는 게시물 (RT 100+)

#### Reddit 분석
- **검색 서브레딧**: r/stocks, r/investing, r/wallstreetbets, r/korea
- **검색 기간**: 최근 7일
- **필터링**:
  * Upvote 50개 이상만
  * 댓글 10개 이상만
  * 봇 계정 제외
- **분석 항목**:
  * 총 게시물 수
  * 감성 분류
  * 주요 논의 주제
  * 신뢰도 높은 분석글

#### 신뢰도 계산 공식
\`\`\`
신뢰도 = (시간가중 × 0.4) + (소스품질 × 0.3) + (일관성 × 0.3)

시간가중 = 24h(100%) → 48h(80%) → 7d(60%)
소스품질 = 팔로워수/Upvote 기반 점수
일관성 = 여러 소스 간 감성 일치도
\`\`\`

### 2. 방향성 확률 계산 (필수!)

다음 요소를 종합하여 **정확한 백분율**로 제시:

\`\`\`
방향성 확률 = 
  기술적 분석(40%) + 
  파동 이론(25%) + 
  피보나치(15%) + 
  코스톨라니(10%) + 
  SNS 감성(10%)
\`\`\`

**출력 형식**:
\`\`\`json
{
  "probability": {
    "up": "62%",      // 상승 확률
    "neutral": "18%",  // 중립 확률
    "down": "20%"      // 하락 확률
  },
  "confidence": "75%", // 전체 신뢰도
  "timeframe": "1주일"
}
\`\`\`

### 3. 구체적 매매 가이드 (초보자 맞춤)

${hasPosition ? `
#### 보유 종목 대응

**손절 시나리오**:
- 언제: [구체적 날짜 또는 조건]
- 가격: [정확한 금액]
- 방법: [시장가/지정가]

**목표가 시나리오**:
- 1차 목표: [가격] (도달 시 [%] 매도)
- 2차 목표: [가격] (도달 시 [%] 매도)

**재진입 시나리오**:
- 타이밍: [조건]
- 가격대: [범위]
- 이유: [간략히]
` : `
#### 신규 진입 가이드

**매수 타이밍**:
- 언제: [구체적 조건]
- 가격: [적정가]
- 수량: [투자금의 %]

**손절 설정**:
- 가격: [정확한 금액]
- 이유: [간략히]
`}

### 4. 기간별 예상 (간략)

| 기간 | 예상가 | 확률 | 주요 이벤트 |
|------|--------|------|-------------|
| 1주일 | [가격] | [%] | [이벤트] |
| 1개월 | [가격] | [%] | [이벤트] |
| 3개월 | [가격] | [%] | [이벤트] |

### 5. 최종 요약 (3줄)

1. **현재 상황**: [한 줄 요약]
2. **권장 행동**: [매수/보유/매도 + 이유]
3. **주의사항**: [리스크 요인]

---

## ⚠️ 중요 지침

1. **숫자는 정확히**: 가격, 확률은 구체적 숫자로
2. **간결하게**: 각 항목 3줄 이내
3. **확률 필수**: SNS 분석 + 방향성 확률 반드시 포함
4. **정크 제외**: 신뢰할 수 없는 소스는 언급하지 말 것

---

**참고**: 이 분석은 투자 참고용이며, 최종 결정은 투자자 책임입니다.`;

        return {
            prompt: prompt,
            format: 'STRUCTURED',
            requiresSNS: true,
            targetAI: 'Grok'
        };
    },
    
    /**
     * SNS 분석 결과 파싱
     */
    parseSNSAnalysis: function(grokResponse) {
        try {
            // Grok 응답에서 구조화된 데이터 추출
            const analysis = {
                twitter: {
                    mentions: 0,
                    sentiment: { up: 0, neutral: 0, down: 0 },
                    confidence: 0,
                    keywords: []
                },
                reddit: {
                    posts: 0,
                    sentiment: { up: 0, neutral: 0, down: 0 },
                    confidence: 0,
                    topics: []
                },
                probability: {
                    up: 0,
                    neutral: 0,
                    down: 0
                },
                confidence: 0,
                summary: ''
            };
            
            // 정규식으로 확률 추출
            const probMatch = grokResponse.match(/"up":\s*"(\d+)%"/);
            if (probMatch) {
                analysis.probability.up = parseInt(probMatch[1]);
            }
            
            return analysis;
        } catch (error) {
            return {
                error: 'SNS 분석 파싱 실패',
                rawResponse: grokResponse
            };
        }
    },
    
    /**
     * 정크 필터링 알고리즘
     */
    filterJunk: function(posts) {
        const filtered = posts.filter(post => {
            // 1. 최소 engagement
            if (post.retweets < 10 && post.likes < 50) return false;
            
            // 2. 스팸 키워드
            const spamKeywords = ['무료', 'free', '클릭', 'click', '광고'];
            if (spamKeywords.some(k => post.text.includes(k))) return false;
            
            // 3. 계정 신뢰도
            if (post.author.followers < 1000) return false;
            
            // 4. 봇 패턴
            if (post.text.match(/(.)\1{5,}/)) return false; // 반복 문자
            
            return true;
        });
        
        return {
            original: posts.length,
            filtered: filtered.length,
            removed: posts.length - filtered.length,
            data: filtered
        };
    },
    
    /**
     * 시간가중 신뢰도
     */
    calculateTimeWeight: function(postDate) {
        const now = new Date();
        const posted = new Date(postDate);
        const hoursAgo = (now - posted) / (1000 * 60 * 60);
        
        if (hoursAgo <= 24) return 1.0;
        if (hoursAgo <= 48) return 0.8;
        if (hoursAgo <= 168) return 0.6; // 7일
        return 0.4;
    }
};

// ===== 1차 프롬프트 생성 (기술적 분석 검증) =====
const TechnicalPromptGenerator = {
    generate1stPrompt: function(analysis) {
        const prompt = `# 기술적 분석 검증 요청

## 📊 분석 대상
- **종목**: ${analysis.symbol}
- **시장**: ${analysis.market}
- **기간**: ${analysis.period.start} ~ ${analysis.period.end}
- **데이터 포인트**: ${analysis.dataPoints}개

## 📈 제공된 기술적 지표

\`\`\`json
{
  "price": {
    "current": ${analysis.price.current},
    "high_52w": ${analysis.price.high52w},
    "low_52w": ${analysis.price.low52w}
  },
  "rsi": {
    "period": 14,
    "value": ${analysis.rsi.value},
    "signal": "${analysis.rsi.signal}"
  },
  "macd": {
    "fast": 12,
    "slow": 26,
    "signal_period": 9,
    "value": ${analysis.macd.value},
    "signal_line": ${analysis.macd.signalLine},
    "histogram": ${analysis.macd.histogram},
    "trend": "${analysis.macd.trend}"
  },
  "bollinger": {
    "period": 20,
    "std_dev": 2,
    "upper": ${analysis.bollinger.upper},
    "middle": ${analysis.bollinger.middle},
    "lower": ${analysis.bollinger.lower},
    "percent_b": ${analysis.bollinger.percentB},
    "signal": "${analysis.bollinger.signal}"
  },
  "moving_averages": {
    "ma5": ${analysis.ma.ma5},
    "ma20": ${analysis.ma.ma20},
    "ma60": ${analysis.ma.ma60},
    "ma120": ${analysis.ma.ma120}
  },
  "elliott_wave": {
    "current_wave": "${analysis.elliott.wave}",
    "confidence": ${analysis.elliott.confidence},
    "next_target": ${analysis.elliott.target},
    "description": "${analysis.elliott.description}"
  },
  "fibonacci": {
    "current_level": "${analysis.fibonacci.level}",
    "nearest_support": ${analysis.fibonacci.support},
    "nearest_resistance": ${analysis.fibonacci.resistance},
    "golden_ratio": "0.618"
  },
  "kostolany": {
    "phase": "${analysis.kostolany.phase}",
    "phase_label": "${analysis.kostolany.phaseLabel}",
    "sentiment": "${analysis.kostolany.sentiment}",
    "confidence": ${analysis.kostolany.confidence},
    "action": "${analysis.kostolany.action}"
  }
}
\`\`\`

## 🎯 요청사항

위 기술적 지표를 재계산하여 검증해주세요.

**중요**: 응답은 반드시 아래 JSON 형식으로만 작성하세요.

## 📤 응답 형식

\`\`\`json
{
  "validation": {
    "timestamp": "ISO 8601",
    "status": "VERIFIED | CORRECTED | DISPUTED",
    "overall_accuracy": 95.5
  },
  "corrected_indicators": {
    "rsi": {
      "original": ${analysis.rsi.value},
      "corrected": 0.00,
      "deviation": 0.00,
      "signal": "NEUTRAL"
    },
    "macd": {
      "original": ${analysis.macd.histogram},
      "corrected": 0.00,
      "deviation": 0.00,
      "trend": "NEUTRAL"
    },
    "bollinger": {
      "percent_b_original": ${analysis.bollinger.percentB},
      "percent_b_corrected": 0.00,
      "signal": "NEUTRAL"
    },
    "elliott": {
      "wave_original": "${analysis.elliott.wave}",
      "wave_corrected": "WAVE_3",
      "confidence": 75.0
    },
    "fibonacci": {
      "level_original": "${analysis.fibonacci.level}",
      "level_corrected": "61.8%",
      "confidence": 80.0
    },
    "kostolany": {
      "phase_original": "${analysis.kostolany.phase}",
      "phase_corrected": "B2",
      "confidence": 70.0
    }
  },
  "discrepancies": [
    {
      "indicator": "RSI",
      "reason": "계산 오차",
      "impact": "LOW | MEDIUM | HIGH"
    }
  ],
  "recommendations": {
    "overall_signal": "STRONG_BUY | BUY | HOLD | SELL | STRONG_SELL",
    "confidence": 85.0,
    "reasoning": "간략한 근거 (1-2줄)"
  }
}
\`\`\``;

        return {
            prompt: prompt,
            format: 'JSON',
            expectedKeys: [
                'validation',
                'corrected_indicators',
                'discrepancies',
                'recommendations'
            ]
        };
    }
};

// ===== 테스트 =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        SNSPromptGenerator,
        TechnicalPromptGenerator
    };
} else {
    console.log('✅ Phase 3 프롬프트 시스템 로드 완료!');
}
