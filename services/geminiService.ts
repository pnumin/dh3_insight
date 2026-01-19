import { GoogleGenAI, Type } from "@google/genai";
import { ContentProposal, ContentType } from "../types";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is missing in the environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key' });

export const generateProposal = async (topic: string): Promise<ContentProposal> => {
  const model = "gemini-3-flash-preview";

  const prompt = `
    당신은 데이터 분석가이자 인문학적 소양을 갖춘 크리에이티브 디렉터입니다.
    주제: "${topic}"

    이 주제를 바탕으로 대중에게 깊은 울림을 줄 수 있는 콘텐츠(영상 또는 스토리북) 기획안을 작성해주세요.
    
    다음 단계로 생각하세요:
    1. 가상의 데이터 분석: 다음 항목들에 대해 분석 결과와 분석한 구체적인 데이터 출처(예: 댓글 수, 기간, 특정 매체 등)를 구체적으로 상상하여 명시하세요.
       - 유튜브 댓글의 숨겨진 욕망
       - 뉴스 기사의 사회적 톤
       - SNS의 감성 키워드
       - 이와 연결될 수 있는 역사적 사건이나 고전 문학
    2. 인문학적 통찰: 위 데이터들이 가리키는 현대인의 결핍이나 갈망을 철학적/인문학적으로 해석하세요.
    3. 창의적 기획: 이를 해소하거나 위로할 수 있는 구체적인 콘텐츠를 기획하세요.

    결과는 반드시 다음 JSON 스키마를 따라야 합니다.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            topic: { type: Type.STRING },
            title: { type: Type.STRING, description: "매력적이고 감성적인 콘텐츠 제목" },
            targetAudience: { type: Type.STRING },
            contentType: { 
              type: Type.STRING, 
              enum: [ContentType.VIDEO, ContentType.STORYBOOK],
              description: "VIDEO 또는 STORYBOOK 중 하나 선택" 
            },
            dataAnalysis: {
              type: Type.OBJECT,
              properties: {
                youtubeSentiment: { 
                  type: Type.OBJECT,
                  properties: {
                    finding: { type: Type.STRING, description: "대중의 니즈 분석 결과" },
                    dataSource: { type: Type.STRING, description: "분석한 유튜브 채널, 영상 수, 댓글 수 등 구체적 출처" }
                  },
                  required: ["finding", "dataSource"]
                },
                newsTrends: { 
                  type: Type.OBJECT,
                  properties: {
                    finding: { type: Type.STRING, description: "사회적 현상 분석 결과" },
                    dataSource: { type: Type.STRING, description: "분석한 언론사, 기사 수, 기간 등 구체적 출처" }
                  },
                  required: ["finding", "dataSource"]
                },
                snsKeywords: { 
                  type: Type.OBJECT,
                  properties: {
                    finding: { type: Type.STRING, description: "SNS 감성 분석 결과" },
                    dataSource: { type: Type.STRING, description: "분석한 플랫폼, 해시태그, 게시글 수 등 구체적 출처" }
                  },
                  required: ["finding", "dataSource"]
                },
                historicalContext: { 
                  type: Type.OBJECT,
                  properties: {
                    finding: { type: Type.STRING, description: "역사/고전 연결 분석 결과" },
                    dataSource: { type: Type.STRING, description: "참고한 역사 사료, 문학 작품명 등 구체적 출처" }
                  },
                  required: ["finding", "dataSource"]
                }
              },
              required: ["youtubeSentiment", "newsTrends", "snsKeywords", "historicalContext"]
            },
            humanisticInsight: { type: Type.STRING, description: "데이터 이면의 철학적 의미와 통찰" },
            creativeConcept: { type: Type.STRING, description: "기획 의도 및 컨셉 설명" },
            storyline: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "기승전결 구조의 스토리 라인 4~5줄"
            },
            keyMessage: { type: Type.STRING, description: "대중에게 전하고 싶은 한 문장의 메시지" }
          },
          required: ["topic", "title", "targetAudience", "contentType", "dataAnalysis", "humanisticInsight", "creativeConcept", "storyline", "keyMessage"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const parsedData = JSON.parse(text) as ContentProposal;
    return parsedData;

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw new Error("기획안을 생성하는 도중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.");
  }
};