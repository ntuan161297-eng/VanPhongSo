import { ProjectItem } from '../types';

export const PROJECTS_MOCK: ProjectItem[] = [
  {
    "id": "proj-1",
    "code": "DA-GT-01",
    "name": "Dự án đầu tư xây dựng đường Vành đai 4 - Vùng Thủ đô Hà Nội (Đoạn qua tỉnh Hưng Yên)",
    "sector": "GIAO_THONG",
    "capitalSource": "NSNN",
    "investor": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
    "managingDept": "Sở Xây dựng",
    "district": "Xã Văn Giang, Xã Nghĩa Trụ, Xã Yên Mỹ",
    "totalInvestment": 5244.5,
    "disbursedAmount": 3820.2,
    "progress": 74,
    "status": "CHAM_TIEN_DO",
    "currentStage": "GIAI_PHONG_MAT_BANG",
    "startDate": "2023-06-25",
    "finishDate": "2027-12-31",
    "landArea": 232,
    "landClearanceProgress": 88.5,
    "landClearanceArea": "205.4 ha / 232 ha",
    "landClearanceNote": "Còn vướng mắc 78 hộ tại 3 khu tái định cư và di dời đường điện 220kV qua địa bàn Xã Văn Giang và Xã Yên Mỹ.",
    "bottlenecks": [
      "GPMB khu dân cư tập trung tại Xã Văn Giang chưa đồng thuận đơn giá bồi thường đất ở",
      "Thiếu hụt nguồn vật liệu cát đắp nền đường K95/K98",
      "Thủ tục cắt điện thi công di dời 3 vị trí cột điện cao thế 220kV kéo dài"
    ],
    "milestones": [
      {
        "name": "Khởi công xây dựng",
        "date": "2023-06-25",
        "status": "HOAN_THANH"
      },
      {
        "name": "Bàn giao 70% mặt bằng",
        "date": "2023-12-30",
        "status": "HOAN_THANH"
      },
      {
        "name": "Bàn giao 100% mặt bằng",
        "date": "2024-06-30",
        "status": "CHAM"
      },
      {
        "name": "Hoàn thành nền đường tuyến chính",
        "date": "2025-06-30",
        "status": "DANG_LAM"
      },
      {
        "name": "Thông xe kỹ thuật toàn tuyến",
        "date": "2026-12-30",
        "status": "CHUA_DEN"
      }
    ],
    "legalDocs": [
      "Nghị quyết số 56/2022/QH15",
      "Quyết định số 1420/QĐ-UBND tỉnh Hưng Yên"
    ],
    "coordinates": [
      20.9167,
      105.9556
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "56/2022/QH15",
      "policyDecisionDate": "2022-06-16",
      "currentStep": "Đã hoàn thành phê duyệt thiết kế BVTC, đang triển khai thi công và bồi thường GPMB song song",
      "procedureStatus": "HOAN_THANH",
      "procedureNotes": "Thủ tục pháp lý đầu tư đã hoàn tất đầy đủ theo cơ chế đặc thù của Quốc hội."
    },
    "landClearanceStage": {
      "totalArea": 232,
      "surveyedArea": 232,
      "surveyedPercent": 100,
      "handedOverArea": 205.4,
      "handedOverPercent": 88.5,
      "totalPlots": 4176,
      "surveyedPlots": 4176,
      "handedOverPlots": 3696,
      "compensationPlan": {
        "totalCompensationAmount": 2150,
        "paidAmount": 1890.5,
        "paidPercent": 87.9,
        "totalHouseholds": 1420,
        "paidHouseholds": 1342,
        "unresolvedHouseholds": 78,
        "resettlementArrangement": "Bố trí 3 khu tái định cư tại Xã Văn Giang, Xã Nghĩa Trụ và Xã Yên Mỹ. Đã giao đất 85/112 lô tái định cư."
      },
      "clearanceStatus": "CHAM_TIEN_DO",
      "clearanceNotes": "78 hộ dân tại Xã Văn Giang chưa nhận tiền do kiến nghị về đơn giá bồi thường đất ở và chậm giao đất tái định cư.",
      "landTypes": {
        "agriculturalLand": 167,
        "residentialLand": 41.8,
        "publicLand": 23.2
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "232/232 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "213.4/232 ha",
          "percent": 92,
          "status": "VUONG_MAC",
          "note": "Vướng mắc một số thửa đất chưa đồng thuận đơn giá đất ở."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "1257/1420 hộ (205.4 ha)",
          "percent": 89,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 1890.5 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Đã bảo vệ thi công 3/5 vị trí",
          "percent": 60,
          "status": "DANG_THUC_HIEN",
          "note": "Đang hoàn thiện hồ sơ cưỡng chế thu hồi đất theo đúng quy định pháp luật."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 68,
      "constructionPlanNotes": "Triển khai đồng loạt 4 mũi thi công phân đoạn nền đường, cọc khoan nhồi mố trụ cầu vượt sông Bắc Hưng Hải.",
      "items": [
        {
          "id": "c1-1",
          "name": "Gói thầu số 01: Thi công xây dựng đoạn Km19+900 - Km32+000",
          "contractor": "Vinaconex",
          "plannedProgress": 75,
          "actualProgress": 65,
          "status": "CHAM_TIEN_DO",
          "note": "Thiếu cát đắp nền",
          "allocatedCapital": 1748.2,
          "disbursedCapital": 1136.3,
          "disbursementRate": 65
        },
        {
          "id": "c1-2",
          "name": "Gói thầu số 02: Thi công xây dựng cầu vượt nút giao cao tốc",
          "contractor": "Công ty Phương Thành",
          "plannedProgress": 80,
          "actualProgress": 78,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 1748.2,
          "disbursedCapital": 1363.6,
          "disbursementRate": 78
        },
        {
          "id": "c1-3",
          "name": "Gói thầu số 03: Xây dựng hệ thống thoát nước và đường gom dân sinh",
          "contractor": "Công ty TNHH Hiệp Phú",
          "plannedProgress": 70,
          "actualProgress": 62,
          "status": "CHAM_TIEN_DO",
          "note": "Chờ bàn giao mặt bằng cục bộ",
          "allocatedCapital": 1748.2,
          "disbursedCapital": 1083.9,
          "disbursementRate": 62
        }
      ],
      "constructionStatus": "DUNG_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": true,
      "riskLevel": "CHAM_TIEN_DO",
      "delayedStage": "GIAI_PHONG_MAT_BANG",
      "delayedStageLabel": "Giải phóng mặt bằng & Tái định cư",
      "bottleneckLocation": "Khu vực 78 hộ dân giáp ranh nút giao Xã Văn Giang và hành lang di dời 3 vị trí cột điện cao thế 220kV Xã Yên Mỹ",
      "leadDepartment": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
      "cooperatingDepartments": [
        "UBND Xã Văn Giang",
        "UBND Xã Yên Mỹ",
        "Sở Nông nghiệp và Môi trường",
        "Sở Xây dựng",
        "Công ty Truyền tải điện 1 (EVNNPT)"
      ],
      "detailedDifficulties": "78 hộ dân tại Xã Văn Giang chưa nhận tiền do so sánh giá bồi thường đất ở giáp ranh Hà Nội; Hạ tầng kỹ thuật khu tái định cư Xã Văn Giang thi công chậm so với kế hoạch; Việc thỏa thuận lịch cắt điện thi công di dời đường điện 220kV kéo dài.",
      "proposalsAndRecommendations": "Đề nghị UBND tỉnh tổ chức đối thoại trực tiếp với các hộ dân; chỉ đạo UBND Xã Văn Giang khẩn trương hoàn thành hạ tầng tái định cư trong tháng 11/2026; giao Sở Xây dựng phối hợp Sở Nông nghiệp và Môi trường rà soát cơ chế hỗ trợ khác theo đúng Luật Đất đai mới.",
      "expediteHistory": [
        {
          "id": "exp-1",
          "date": "2026-09-15",
          "action": "Công văn đôn đốc số 245/UBND-KT",
          "signer": "Phó Chủ tịch UBND tỉnh",
          "content": "Yêu cầu UBND Xã Văn Giang hoàn tất bàn giao 100% mặt bằng trước ngày 30/11/2026.",
          "feedbackDeadline": "2026-11-30"
        },
        {
          "id": "exp-2",
          "date": "2026-10-02",
          "action": "Thông báo kết luận số 182/TB-VP",
          "signer": "Chủ tịch UBND tỉnh",
          "content": "Giao Sở Xây dựng phối hợp Sở Nông nghiệp và Môi trường rà soát cơ chế hỗ trợ theo quy định mới.",
          "feedbackDeadline": "2026-10-25"
        }
      ]
    },
    "unresolvedIssues": "Vướng GPMB 78 hộ tại Xã Văn Giang chưa nhận tiền; chậm di dời 3 vị trí cột điện 220kV Xã Yên Mỹ; thiếu cát đắp nền.",
    "capitalBreakdown": {
      "centralBudget": 1573.4,
      "localBudget": 1311.1,
      "odaBudget": 2360,
      "socialBudget": 0
    },
    "settlementStage": {
      "settlementProgress": 10,
      "totalContractValue": 4824.9,
      "totalAcceptedValue": 3495.4,
      "totalSettledValue": 0,
      "settlementStatus": "CHUA_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-1-1",
          "contractNo": "HĐ-XL-01/DA-GT-01",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Vinaconex",
          "contractValue": 3408.9,
          "acceptedValue": 2522.6,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-1-2",
          "contractNo": "HĐ-TB-02/DA-GT-01",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 1153.8,
          "acceptedValue": 778.8,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-1-3",
          "contractNo": "HĐ-TV-03/DA-GT-01",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 262.2,
          "acceptedValue": 194,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Tiến độ thực hiện dự án bị chậm so với kế hoạch ban đầu do vướng mắc kéo dài trong công tác GPMB và hoàn thiện thủ tục. Cần sự vào cuộc quyết liệt của các cấp ngành.",
      "strengths": "Chủ đầu tư đã chủ động huy động nguồn vốn; đã hoàn thành phê duyệt thiết kế bản vẽ thi công và các thủ tục pháp lý cơ bản.",
      "drawbacks": "78 hộ dân tại Xã Văn Giang chưa nhận tiền do so sánh giá bồi thường đất ở giáp ranh Hà Nội; Hạ tầng kỹ thuật khu tái định cư Xã Văn Giang thi công chậm so với kế hoạch; Việc thỏa thuận lịch cắt điện thi công di dời đường điện 220kV kéo dài.",
      "direction": "Đề nghị UBND tỉnh tổ chức đối thoại trực tiếp với các hộ dân; chỉ đạo UBND Xã Văn Giang khẩn trương hoàn thành hạ tầng tái định cư trong tháng 11/2026; giao Sở Xây dựng phối hợp Sở Nông nghiệp và Môi trường rà soát cơ chế hỗ trợ khác theo đúng Luật Đất đai mới.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-2",
    "code": "DA-GT-02",
    "name": "Dự án xây dựng tuyến đường trục phát triển kinh tế Tân Phúc - Võng Phan (giai đoạn 1)",
    "sector": "GIAO_THONG",
    "capitalSource": "NSNN",
    "investor": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
    "managingDept": "Sở Xây dựng",
    "district": "Xã Ân Thi, Xã Tiên Lữ, Xã Quang Hưng",
    "totalInvestment": 2986,
    "disbursedAmount": 2150,
    "progress": 72,
    "status": "DANG_TRIEN_KHAI",
    "currentStage": "THI_CONG_XAY_DUNG",
    "startDate": "2023-08-10",
    "finishDate": "2026-10-15",
    "landArea": 151,
    "landClearanceProgress": 96,
    "landClearanceArea": "145 ha / 151 ha",
    "landClearanceNote": "Đã bàn giao cơ bản đất nông nghiệp, mặt bằng thông suốt.",
    "bottlenecks": [],
    "milestones": [
      {
        "name": "Phê duyệt thiết kế BVTC",
        "date": "2023-05-15",
        "status": "HOAN_THANH"
      },
      {
        "name": "Triển khai thi công Gói thầu 01",
        "date": "2023-09-01",
        "status": "HOAN_THANH"
      },
      {
        "name": "Hợp long các cầu trên tuyến",
        "date": "2025-04-30",
        "status": "DANG_LAM"
      },
      {
        "name": "Thảm bê tông nhựa toàn tuyến",
        "date": "2026-06-30",
        "status": "CHUA_DEN"
      }
    ],
    "legalDocs": [
      "QĐ số 890/QĐ-UBND"
    ],
    "coordinates": [
      20.785,
      106.12
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "312/QĐ-HĐND",
      "policyDecisionDate": "2022-11-20",
      "currentStep": "Thi công xây lắp đại trà trên toàn tuyến, giải ngân đạt tiến độ kế hoạch",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 151,
      "surveyedArea": 151,
      "surveyedPercent": 100,
      "handedOverArea": 145,
      "handedOverPercent": 96,
      "totalPlots": 2718,
      "surveyedPlots": 2718,
      "handedOverPlots": 2610,
      "compensationPlan": {
        "totalCompensationAmount": 850,
        "paidAmount": 820,
        "paidPercent": 96.5,
        "totalHouseholds": 890,
        "paidHouseholds": 875,
        "unresolvedHouseholds": 15,
        "resettlementArrangement": "Bố trí 25 lô đất tái định cư tại Xã Ân Thi, các hộ đã nhận đất xây nhà."
      },
      "clearanceStatus": "DANG_THUC_HIEN",
      "clearanceNotes": "Còn 6ha đất nông nghiệp đang hoàn tất hồ sơ chi trả đợt cuối.",
      "landTypes": {
        "agriculturalLand": 108.7,
        "residentialLand": 27.2,
        "publicLand": 15.1
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "151/151 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "151/151 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "854/890 hộ (145 ha)",
          "percent": 96,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 820 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 72,
      "constructionPlanNotes": "Thi công đồng loạt 3 phân đoạn, hoàn thiện đắp đất K98 và móng cọc các cầu.",
      "items": [
        {
          "id": "c2-1",
          "name": "Đoạn Tân Phúc - Km15+000",
          "contractor": "Công ty TNHH Xây dựng Hưng Long",
          "plannedProgress": 70,
          "actualProgress": 72,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 1493,
          "disbursedCapital": 1075,
          "disbursementRate": 72
        },
        {
          "id": "c2-2",
          "name": "Đoạn Km15+000 - Võng Phan",
          "contractor": "Công ty CP Đầu tư XD Hải Phát",
          "plannedProgress": 75,
          "actualProgress": 72,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 1493,
          "disbursedCapital": 1075,
          "disbursementRate": 72
        }
      ],
      "constructionStatus": "DUNG_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Đúng tiến độ",
      "bottleneckLocation": "Mặt bằng thông suốt",
      "leadDepartment": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
      "cooperatingDepartments": [
        "UBND Xã Ân Thi",
        "UBND Xã Tiên Lữ",
        "Sở Xây dựng"
      ],
      "detailedDifficulties": "Công tác thi công đảm bảo kế hoạch đề ra, không có vướng mắc nghiêm trọng.",
      "proposalsAndRecommendations": "Tiếp tục duy trì tiến độ, đôn đốc nhà thầu thảm bê tông nhựa đúng thời hạn.",
      "expediteHistory": []
    },
    "unresolvedIssues": "Không có vướng mắc lớn; thi công đúng tiến độ",
    "capitalBreakdown": {
      "centralBudget": 1642.3,
      "localBudget": 1343.7,
      "odaBudget": 0,
      "socialBudget": 0
    },
    "settlementStage": {
      "settlementProgress": 58,
      "totalContractValue": 2747.1,
      "totalAcceptedValue": 1931.9,
      "totalSettledValue": 0,
      "settlementStatus": "DANG_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-2-1",
          "contractNo": "HĐ-XL-01/DA-GT-02",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Công ty TNHH Xây dựng Hưng Long",
          "contractValue": 1940.9,
          "acceptedValue": 1397.4,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-2-2",
          "contractNo": "HĐ-TB-02/DA-GT-02",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 656.9,
          "acceptedValue": 427,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-2-3",
          "contractNo": "HĐ-TV-03/DA-GT-02",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 149.3,
          "acceptedValue": 107.5,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Dự án được triển khai cơ bản bám sát kế hoạch tiến độ; công tác phối hợp giữa Chủ đầu tư và chính quyền địa phương diễn ra đồng bộ, hiệu quả.",
      "strengths": "Mặt bằng sạch bàn giao đúng mốc thời gian cam kết; nhà thầu tập trung tối đa nhân lực, máy móc thi công 3 ca liên tục, đảm bảo an toàn lao động và chất lượng công trình.",
      "drawbacks": "Thời tiết mưa bão cục bộ làm ảnh hưởng một phần đến công tác đào đắp nền, cần tiếp tục đẩy nhanh giải ngân vốn.",
      "direction": "Tiếp tục duy trì nhịp độ thi công; thực hiện nghiệm thu cuốn chiếu từng hạng mục để đẩy nhanh tỷ lệ giải ngân vốn năm 2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-3",
    "code": "DA-GT-03",
    "name": "Dự án nâng cấp, mở rộng tuyến đường liên tỉnh Hà Nội - Hưng Yên (đoạn qua Xã Yên Mỹ và Xã Khoái Châu)",
    "sector": "GIAO_THONG",
    "capitalSource": "NSNN",
    "investor": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
    "managingDept": "Sở Xây dựng",
    "district": "Xã Yên Mỹ, Xã Khoái Châu",
    "totalInvestment": 2897,
    "disbursedAmount": 1420,
    "progress": 49,
    "status": "CHAM_TIEN_DO",
    "currentStage": "THI_CONG_XAY_DUNG",
    "startDate": "2023-11-05",
    "finishDate": "2026-12-31",
    "landArea": 110,
    "landClearanceProgress": 82,
    "landClearanceArea": "90.2 ha / 110 ha",
    "landClearanceNote": "Vướng 42 hộ dân mặt tiền đường 379 tại Xã Yên Mỹ chưa thống nhất giá đền bù đất ở.",
    "bottlenecks": [
      "Nhà thầu thiếu hụt cát san lấp và đá cấp phối",
      "Vướng mặt bằng thi công mố cầu số 2 tại Xã Khoái Châu",
      "Di dời đường ống cấp nước sạch D400 chưa hoàn thành"
    ],
    "milestones": [
      {
        "name": "Bàn giao cọc mốc GPMB",
        "date": "2023-12-15",
        "status": "HOAN_THANH"
      },
      {
        "name": "Khởi công mở rộng mặt đường",
        "date": "2024-03-01",
        "status": "HOAN_THANH"
      },
      {
        "name": "Hoàn thành mở rộng nền đường 4 làn xe",
        "date": "2025-06-30",
        "status": "CHAM"
      }
    ],
    "legalDocs": [
      "Nghị quyết số 120/NQ-HĐND"
    ],
    "coordinates": [
      20.84,
      106.01
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "120/NQ-HĐND",
      "policyDecisionDate": "2023-04-12",
      "currentStep": "Đang thi công nền mặt đường và hệ thống thoát nước dọc tuyến",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 110,
      "surveyedArea": 110,
      "surveyedPercent": 100,
      "handedOverArea": 90.2,
      "handedOverPercent": 82,
      "totalPlots": 1850,
      "surveyedPlots": 1850,
      "handedOverPlots": 1517,
      "compensationPlan": {
        "totalCompensationAmount": 760,
        "paidAmount": 580,
        "paidPercent": 76.3,
        "totalHouseholds": 520,
        "paidHouseholds": 478,
        "unresolvedHouseholds": 42,
        "resettlementArrangement": "Khu tái định cư Xã Yên Mỹ đang hoàn thiện hạ tầng kỹ thuật."
      },
      "clearanceStatus": "CHAM_TIEN_DO",
      "clearanceNotes": "42 hộ mặt tiền kinh doanh kiến nghị giá bồi thường đất ở chưa thỏa đáng.",
      "landTypes": {
        "agriculturalLand": 79.2,
        "residentialLand": 19.8,
        "publicLand": 11
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "110/110 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "101.2/110 ha",
          "percent": 92,
          "status": "VUONG_MAC",
          "note": "Vướng mắc một số thửa đất chưa đồng thuận đơn giá đất ở."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "426/520 hộ (90.2 ha)",
          "percent": 82,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 580 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Đã bảo vệ thi công 3/5 vị trí",
          "percent": 60,
          "status": "DANG_THUC_HIEN",
          "note": "Đang hoàn thiện hồ sơ cưỡng chế thu hồi đất theo đúng quy định pháp luật."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 45,
      "constructionPlanNotes": "Thi công cầm chừng phân đoạn qua Xã Yên Mỹ do mặt bằng ngắt quãng.",
      "items": [
        {
          "id": "c3-1",
          "name": "Gói thầu XL-01: Mở rộng đoạn Km0 - Km10",
          "contractor": "Công ty CP Cầu đường Hưng Yên",
          "plannedProgress": 60,
          "actualProgress": 48,
          "status": "CHAM_TIEN_DO",
          "note": "Vướng mặt bằng",
          "allocatedCapital": 1448.5,
          "disbursedCapital": 695.3,
          "disbursementRate": 48
        },
        {
          "id": "c3-2",
          "name": "Gói thầu XL-02: Cầu vượt sông và cống hộp",
          "contractor": "Công ty TNHH MTV Xây dựng số 1",
          "plannedProgress": 55,
          "actualProgress": 42,
          "status": "CHAM_TIEN_DO",
          "note": "Thiếu vật liệu",
          "allocatedCapital": 1448.5,
          "disbursedCapital": 608.4,
          "disbursementRate": 42
        }
      ],
      "constructionStatus": "CHAM_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": true,
      "riskLevel": "CHAM_TIEN_DO",
      "delayedStage": "THI_CONG_XAY_DUNG",
      "delayedStageLabel": "Thi công xây dựng & Nguồn vật liệu",
      "bottleneckLocation": "Gói thầu XL-01 đoạn qua Xã Yên Mỹ và vị trí mố cầu số 2 tại Xã Khoái Châu",
      "leadDepartment": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
      "cooperatingDepartments": [
        "UBND Xã Yên Mỹ",
        "UBND Xã Khoái Châu",
        "Sở Xây dựng",
        "Sở Nông nghiệp và Môi trường"
      ],
      "detailedDifficulties": "Nhà thầu thiếu hụt nghiêm trọng cát đắp nền k95/k98 do các mỏ hạn chế công suất; 42 hộ dân mặt tiền Xã Yên Mỹ chưa bàn giao mặt bằng; đường ống nước D400 vướng tim đường chưa di dời.",
      "proposalsAndRecommendations": "Đề nghị UBND tỉnh xem xét cấp phép khai thác tạm các mỏ cát trên sông Hồng phục vụ công trình trọng điểm; yêu cầu UBND Xã Yên Mỹ dứt điểm giải phóng mặt bằng trong tháng 11/2026; xử phạt nhà thầu thi công không tập trung thiết bị.",
      "expediteHistory": [
        {
          "id": "exp-3-1",
          "date": "2026-08-20",
          "action": "Thông báo kết luận số 145/TB-UBND",
          "signer": "Chủ tịch UBND tỉnh",
          "content": "Yêu cầu tháo gỡ điểm nghẽn vật liệu cát san lấp, đảm bảo tiến độ thông xe.",
          "feedbackDeadline": "2026-10-30"
        }
      ]
    },
    "unresolvedIssues": "Chậm thi công do thiếu cát đắp nền; 42 hộ dân Xã Yên Mỹ chưa bàn giao mặt bằng; vướng di dời ống nước D400.",
    "capitalBreakdown": {
      "centralBudget": 1593.4,
      "localBudget": 1303.6,
      "odaBudget": 0,
      "socialBudget": 0
    },
    "settlementStage": {
      "settlementProgress": 39,
      "totalContractValue": 2665.2,
      "totalAcceptedValue": 1224.7,
      "totalSettledValue": 0,
      "settlementStatus": "DANG_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-3-1",
          "contractNo": "HĐ-XL-01/DA-GT-03",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Công ty CP Cầu đường Hưng Yên",
          "contractValue": 1883.1,
          "acceptedValue": 922.7,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-3-2",
          "contractNo": "HĐ-TB-02/DA-GT-03",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 637.3,
          "acceptedValue": 231,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-3-3",
          "contractNo": "HĐ-TV-03/DA-GT-03",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 144.9,
          "acceptedValue": 71,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Tiến độ thực hiện dự án bị chậm so với kế hoạch ban đầu do vướng mắc kéo dài trong công tác GPMB và hoàn thiện thủ tục. Cần sự vào cuộc quyết liệt của các cấp ngành.",
      "strengths": "Chủ đầu tư đã chủ động huy động nguồn vốn; đã hoàn thành phê duyệt thiết kế bản vẽ thi công và các thủ tục pháp lý cơ bản.",
      "drawbacks": "Nhà thầu thiếu hụt nghiêm trọng cát đắp nền k95/k98 do các mỏ hạn chế công suất; 42 hộ dân mặt tiền Xã Yên Mỹ chưa bàn giao mặt bằng; đường ống nước D400 vướng tim đường chưa di dời.",
      "direction": "Đề nghị UBND tỉnh xem xét cấp phép khai thác tạm các mỏ cát trên sông Hồng phục vụ công trình trọng điểm; yêu cầu UBND Xã Yên Mỹ dứt điểm giải phóng mặt bằng trong tháng 11/2026; xử phạt nhà thầu thi công không tập trung thiết bị.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-4",
    "code": "DA-GT-04",
    "name": "Dự án xây dựng cầu vượt sông Hồng nối Phường Phố Hiến với tỉnh Hà Nam",
    "sector": "GIAO_THONG",
    "capitalSource": "NSNN",
    "investor": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
    "managingDept": "Sở Xây dựng",
    "district": "Phường Phố Hiến, Phường Hồng Châu",
    "totalInvestment": 3850,
    "disbursedAmount": 420,
    "progress": 18,
    "status": "CHUAN_BI_DAU_TU",
    "currentStage": "THU_TUC_DAU_TU",
    "startDate": "2025-01-15",
    "finishDate": "2028-12-31",
    "landArea": 68,
    "landClearanceProgress": 20,
    "landClearanceArea": "13.6 ha / 68 ha",
    "landClearanceNote": "Đang cắm mốc tim tuyến và ranh giới hành lang bảo vệ đê điều.",
    "bottlenecks": [
      "Thẩm định thỏa thuận tĩnh không thông thuyền với Cục Đường thủy nội địa Việt Nam",
      "Thủ tục phê duyệt báo cáo đánh giá tác động môi trường (ĐTM) tại Sở Nông nghiệp và Môi trường"
    ],
    "milestones": [
      {
        "name": "Chấp thuận chủ trương đầu tư",
        "date": "2024-08-25",
        "status": "HOAN_THANH"
      },
      {
        "name": "Phê duyệt Báo cáo NCKT",
        "date": "2025-06-30",
        "status": "DANG_LAM"
      },
      {
        "name": "Khởi công xây dựng trụ cầu",
        "date": "2026-03-30",
        "status": "CHUA_DEN"
      }
    ],
    "legalDocs": [
      "Nghị quyết HĐND tỉnh số 45/2024/NQ-HĐND"
    ],
    "coordinates": [
      20.65,
      106.05
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "45/2024/NQ-HĐND",
      "policyDecisionDate": "2024-08-25",
      "currentStep": "Lập Báo cáo nghiên cứu khả thi, lấy ý kiến thỏa thuận đê điều và thoát lũ sông Hồng",
      "procedureStatus": "DANG_THUC_HIEN",
      "procedures": [
        {
          "id": "p4-1",
          "order": 1,
          "name": "Thủ tục 1: Chấp thuận chủ trương đầu tư công",
          "status": "HOAN_THANH_DUNG_HAN",
          "statusLabel": "Đã hoàn thành đúng hạn",
          "deadline": "30/08/2024",
          "completedDate": "25/08/2024",
          "taskCount": 2,
          "updatedTaskCount": 2,
          "completedTaskCount": 2,
          "leadDept": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
          "coDepts": [
            "Sở Tài chính"
          ],
          "directDocsCount": 1,
          "tasks": [
            {
              "id": "tp4-1",
              "name": "Trình HĐND tỉnh quyết định chủ trương đầu tư",
              "deadline": "15/08/2024",
              "completedDate": "12/08/2024",
              "status": "HOAN_THANH",
              "leadDept": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
              "coDepts": [
                "Sở Tài chính"
              ]
            },
            {
              "id": "tp4-2",
              "name": "Ban hành Quyết định giao nhiệm vụ chủ đầu tư",
              "deadline": "30/08/2024",
              "completedDate": "25/08/2024",
              "status": "HOAN_THANH",
              "leadDept": "Văn phòng UBND tỉnh",
              "coDepts": [
                "Sở Nội vụ"
              ]
            }
          ]
        },
        {
          "id": "p4-2",
          "order": 2,
          "name": "Thủ tục 2: Khảo sát địa hình, thủy văn và lập BCNCKT",
          "status": "HOAN_THANH_DUNG_HAN",
          "statusLabel": "Đã hoàn thành đúng hạn",
          "deadline": "15/12/2025",
          "completedDate": "10/11/2025",
          "taskCount": 3,
          "updatedTaskCount": 3,
          "completedTaskCount": 3,
          "leadDept": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
          "coDepts": [
            "Sở Xây dựng"
          ],
          "directDocsCount": 0,
          "tasks": [
            {
              "id": "tp4-3",
              "name": "Khảo sát địa chất thủy văn lòng sông Hồng",
              "deadline": "15/06/2025",
              "completedDate": "10/06/2025",
              "status": "HOAN_THANH",
              "leadDept": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
              "coDepts": [
                "Sở Xây dựng"
              ]
            },
            {
              "id": "tp4-4",
              "name": "Thỏa thuận tĩnh không cầu vượt sông với Cục Đường thủy nội địa",
              "deadline": "30/09/2025",
              "completedDate": "25/09/2025",
              "status": "HOAN_THANH",
              "leadDept": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
              "coDepts": [
                "Sở Xây dựng"
              ]
            },
            {
              "id": "tp4-5",
              "name": "Lập Báo cáo nghiên cứu khả thi dự án",
              "deadline": "15/12/2025",
              "completedDate": "10/11/2025",
              "status": "HOAN_THANH",
              "leadDept": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
              "coDepts": [
                "Sở Xây dựng"
              ]
            }
          ]
        },
        {
          "id": "p4-3",
          "order": 3,
          "name": "Thủ tục 3: Thẩm định ĐTM và thỏa thuận thoát lũ đê điều",
          "status": "CHAM_TIEN_DO",
          "statusLabel": "Chậm tiến độ",
          "deadline": "30/04/2026",
          "taskCount": 2,
          "updatedTaskCount": 1,
          "completedTaskCount": 0,
          "leadDept": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
          "coDepts": [
            "Sở Nông nghiệp và Môi trường"
          ],
          "directDocsCount": 2,
          "tasks": [
            {
              "id": "tp4-6",
              "name": "Lập hồ sơ thỏa thuận đê điều với Bộ Nông nghiệp & PTNT",
              "deadline": "30/01/2026",
              "status": "CHAM_TIEN_DO",
              "leadDept": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
              "coDepts": [
                "Sở Nông nghiệp và Môi trường"
              ]
            },
            {
              "id": "tp4-7",
              "name": "Thẩm định và phê duyệt Báo cáo ĐTM",
              "deadline": "30/04/2026",
              "status": "CON_HAN",
              "leadDept": "Sở Nông nghiệp và Môi trường",
              "coDepts": [
                "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh"
              ]
            }
          ]
        },
        {
          "id": "p4-4",
          "order": 4,
          "name": "Thủ tục 4: Khảo sát bồi thường giải phóng mặt bằng",
          "status": "CON_HAN",
          "statusLabel": "Còn hạn",
          "deadline": "31/10/2026",
          "taskCount": 3,
          "updatedTaskCount": 1,
          "completedTaskCount": 0,
          "leadDept": "UBND Phường Phố Hiến",
          "coDepts": [
            "Sở Nông nghiệp và Môi trường",
            "Sở Tài chính"
          ],
          "directDocsCount": 0,
          "tasks": [
            {
              "id": "tp4-8",
              "name": "Thông báo thu hồi đất hai đầu cầu dẫn",
              "deadline": "15/05/2026",
              "status": "CON_HAN",
              "leadDept": "UBND Phường Phố Hiến",
              "coDepts": [
                "Sở Nông nghiệp và Môi trường"
              ]
            },
            {
              "id": "tp4-9",
              "name": "Điều tra kiểm đếm đất đai tài sản trên đất",
              "deadline": "30/08/2026",
              "status": "CON_HAN",
              "leadDept": "UBND Phường Phố Hiến",
              "coDepts": [
                "Sở Nông nghiệp và Môi trường"
              ]
            },
            {
              "id": "tp4-10",
              "name": "Phê duyệt phương án bồi thường hỗ trợ tái định cư",
              "deadline": "31/10/2026",
              "status": "CON_HAN",
              "leadDept": "UBND Phường Phố Hiến",
              "coDepts": [
                "Sở Tài chính"
              ]
            }
          ]
        },
        {
          "id": "p4-5",
          "order": 5,
          "name": "Thủ tục 5: Thẩm định thiết kế bản vẽ thi công và đấu thầu",
          "status": "CON_HAN",
          "statusLabel": "Còn hạn",
          "deadline": "31/12/2026",
          "taskCount": 3,
          "updatedTaskCount": 0,
          "completedTaskCount": 0,
          "leadDept": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
          "coDepts": [
            "Sở Xây dựng"
          ],
          "directDocsCount": 0,
          "tasks": [
            {
              "id": "tp4-11",
              "name": "Thẩm định thiết kế kỹ thuật / BVTC",
              "deadline": "15/10/2026",
              "status": "CON_HAN",
              "leadDept": "Sở Xây dựng",
              "coDepts": [
                "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh"
              ]
            },
            {
              "id": "tp4-12",
              "name": "Lập hồ sơ mời thầu xây lắp",
              "deadline": "15/11/2026",
              "status": "CON_HAN",
              "leadDept": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
              "coDepts": [
                "Sở Tài chính"
              ]
            },
            {
              "id": "tp4-13",
              "name": "Phê duyệt kết quả lựa chọn nhà thầu",
              "deadline": "31/12/2026",
              "status": "CON_HAN",
              "leadDept": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
              "coDepts": [
                "Sở Xây dựng"
              ]
            }
          ]
        }
      ]
    },
    "landClearanceStage": {
      "totalArea": 68,
      "surveyedArea": 68,
      "surveyedPercent": 100,
      "handedOverArea": 13.6,
      "handedOverPercent": 20,
      "totalPlots": 720,
      "surveyedPlots": 720,
      "handedOverPlots": 144,
      "compensationPlan": {
        "totalCompensationAmount": 450,
        "paidAmount": 90,
        "paidPercent": 20,
        "totalHouseholds": 280,
        "paidHouseholds": 65,
        "unresolvedHouseholds": 215,
        "resettlementArrangement": "Khu tái định cư Phường Phố Hiến đang lập quy hoạch chi tiết 1/500."
      },
      "clearanceStatus": "DANG_THUC_HIEN",
      "clearanceNotes": "Đang cắm mốc chỉ giới hành lang đê điều.",
      "landTypes": {
        "agriculturalLand": 49,
        "residentialLand": 12.2,
        "publicLand": 6.8
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "68/68 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "68/68 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "56/280 hộ (13.6 ha)",
          "percent": 20,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 90 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 0,
      "constructionPlanNotes": "Chưa triển khai thi công, đang hoàn thiện thủ tục đầu tư.",
      "items": [],
      "constructionStatus": "CHUA_KHOI_CONG"
    },
    "expediteInfo": {
      "isDelayedOrRisk": true,
      "riskLevel": "NGUY_CO_CHAM",
      "delayedStage": "THU_TUC_DAU_TU",
      "delayedStageLabel": "Thủ tục thỏa thuận đê điều & ĐTM",
      "bottleneckLocation": "Vướng hồ sơ thỏa thuận ảnh hưởng dòng chảy và thoát lũ sông Hồng tại Sở Nông nghiệp và Môi trường",
      "leadDepartment": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
      "cooperatingDepartments": [
        "Sở Nông nghiệp và Môi trường",
        "Sở Xây dựng",
        "UBND Phường Phố Hiến",
        "Cục Quản lý Đê điều"
      ],
      "detailedDifficulties": "Hồ sơ thỏa thuận thoát lũ qua cầu vượt sông Hồng cần xin ý kiến nhiều cơ quan trung ương; tiến độ thẩm định báo cáo ĐTM tại Sở Nông nghiệp và Môi trường có nguy cơ chậm hơn 30 ngày.",
      "proposalsAndRecommendations": "Đề nghị Sở Nông nghiệp và Môi trường bố trí cán bộ chuyên trách hỗ trợ chủ đầu tư hoàn thiện hồ sơ đê điều; tham mưu UBND tỉnh có văn bản gửi Bộ Nông nghiệp & PTNT xin ý kiến thống nhất trong tháng 11/2026.",
      "expediteHistory": [
        {
          "id": "exp-4-1",
          "date": "2026-09-28",
          "action": "Phiếu đôn đốc số 88/PĐĐ-VP",
          "signer": "Chánh Văn phòng UBND tỉnh",
          "content": "Đôn đốc Sở Nông nghiệp và Môi trường khẩn trương có ý kiến thẩm định ĐTM.",
          "feedbackDeadline": "2026-10-20"
        }
      ]
    },
    "unresolvedIssues": "Vướng thỏa thuận đê điều và thoát lũ sông Hồng; chậm thẩm định báo cáo ĐTM tại Sở Nông nghiệp và Môi trường.",
    "capitalBreakdown": {
      "centralBudget": 2117.5,
      "localBudget": 1732.5,
      "odaBudget": 0,
      "socialBudget": 0
    },
    "settlementStage": {
      "settlementProgress": 10,
      "totalContractValue": 3542,
      "totalAcceptedValue": 485.2,
      "totalSettledValue": 0,
      "settlementStatus": "CHUA_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-4-1",
          "contractNo": "HĐ-XL-01/DA-GT-04",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Tổng công ty Xây dựng số 1 (CC1)",
          "contractValue": 2502.5,
          "acceptedValue": 450.5,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-4-2",
          "contractNo": "HĐ-TB-02/DA-GT-04",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 847,
          "acceptedValue": 0,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-4-3",
          "contractNo": "HĐ-TV-03/DA-GT-04",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 192.5,
          "acceptedValue": 34.7,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Dự án được triển khai cơ bản bám sát kế hoạch tiến độ; công tác phối hợp giữa Chủ đầu tư và chính quyền địa phương diễn ra đồng bộ, hiệu quả.",
      "strengths": "Mặt bằng sạch bàn giao đúng mốc thời gian cam kết; nhà thầu tập trung tối đa nhân lực, máy móc thi công 3 ca liên tục, đảm bảo an toàn lao động và chất lượng công trình.",
      "drawbacks": "Thời tiết mưa bão cục bộ làm ảnh hưởng một phần đến công tác đào đắp nền, cần tiếp tục đẩy nhanh giải ngân vốn.",
      "direction": "Tiếp tục duy trì nhịp độ thi công; thực hiện nghiệm thu cuốn chiếu từng hạng mục để đẩy nhanh tỷ lệ giải ngân vốn năm 2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-5",
    "code": "DA-GD-01",
    "name": "Dự án đầu tư xây dựng Trường THPT Chuyên tỉnh Hưng Yên (Cơ sở mới hiện đại)",
    "sector": "XAY_DUNG_DAN_DUNG",
    "capitalSource": "NSNN",
    "capitalBreakdown": {
      "centralBudget": 150,
      "localBudget": 500,
      "odaBudget": 0,
      "socialBudget": 0
    },
    "investor": "Ban Quản lý dự án ĐTXD các công trình dân dụng và công nghiệp tỉnh",
    "managingDept": "Sở Giáo dục và Đào tạo",
    "district": "Phường Phố Hiến, Phường Sơn Nam",
    "totalInvestment": 650,
    "disbursedAmount": 645,
    "progress": 99,
    "status": "HOAN_THANH",
    "currentStage": "HOAN_THANH",
    "startDate": "2023-08-15",
    "finishDate": "2026-08-30",
    "landArea": 12.5,
    "landClearanceProgress": 100,
    "landClearanceArea": "12.5 ha / 12.5 ha",
    "landClearanceNote": "Đã hoàn thành 100% GPMB từ năm 2023.",
    "bottlenecks": [],
    "unresolvedIssues": "Đã hoàn thành công tác nghiệm thu PCCC và đưa vào giảng dạy; đang hoàn thiện hồ sơ thẩm tra quyết toán vốn đầu tư.",
    "milestones": [
      {
        "name": "Khởi công xây dựng",
        "date": "2023-08-15",
        "status": "HOAN_THANH"
      },
      {
        "name": "Hoàn thành khối nhà học và thí nghiệm",
        "date": "2025-05-19",
        "status": "HOAN_THANH"
      },
      {
        "name": "Hoàn thành Nhà thi đấu thể thao và bể bơi",
        "date": "2026-06-30",
        "status": "HOAN_THANH"
      },
      {
        "name": "Khánh thành khai giảng năm học mới",
        "date": "2026-09-05",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Quyết định số 1108/QĐ-UBND tỉnh Hưng Yên"
    ],
    "coordinates": [
      20.655,
      106.061
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "1108/QĐ-UBND",
      "policyDecisionDate": "2023-03-10",
      "currentStep": "Đã nghiệm thu đưa vào sử dụng, đang nộp hồ sơ quyết toán vốn A-B",
      "procedureStatus": "HOAN_THANH",
      "procedureNotes": "Đầy đủ biên bản nghiệm thu PCCC của Cục Cảnh sát PCCC & CNCH."
    },
    "landClearanceStage": {
      "totalArea": 12.5,
      "surveyedArea": 12.5,
      "surveyedPercent": 100,
      "handedOverArea": 12.5,
      "handedOverPercent": 100,
      "totalPlots": 145,
      "surveyedPlots": 145,
      "handedOverPlots": 145,
      "landTypes": {
        "agriculturalLand": 10.2,
        "residentialLand": 1.5,
        "publicLand": 0.8
      },
      "compensationPlan": {
        "totalCompensationAmount": 78,
        "paidAmount": 78,
        "paidPercent": 100,
        "totalHouseholds": 92,
        "paidHouseholds": 92,
        "unresolvedHouseholds": 0,
        "resettlementArrangement": "Không vướng mắc tái định cư; toàn bộ các hộ đã nhận đất ổn định."
      },
      "clearanceStatus": "HOAN_THANH",
      "clearanceNotes": "Bàn giao mặt bằng sạch đúng thời hạn cam kết.",
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "12.5/12.5 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "12.5/12.5 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "92/92 hộ (12.5 ha)",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã chi trả 78 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 100,
      "constructionPlanNotes": "Đã thi công hoàn thành toàn bộ khối nhà học, phòng thí nghiệm STEM, ký túc xá và khu thể thao đạt chuẩn quốc tế.",
      "constructionStatus": "HOAN_THANH",
      "items": [
        {
          "id": "c5-1",
          "name": "Gói thầu XL-01: Thi công Khối nhà học chính 4 tầng và Thư viện số hiện đại",
          "contractor": "Công ty Cổ phần Xây dựng và Đầu tư Hưng Yên",
          "plannedProgress": 100,
          "actualProgress": 100,
          "status": "HOAN_THANH",
          "allocatedCapital": 320,
          "disbursedCapital": 320,
          "disbursementRate": 100,
          "note": "Đã bàn giao và đưa vào phục vụ giảng dạy từ đầu năm học mới."
        },
        {
          "id": "c5-2",
          "name": "Gói thầu XL-02: Thi công Nhà thi đấu thể thao đa năng, bể bơi bốn mùa và Ký túc xá học sinh",
          "contractor": "Công ty CP Xây lắp và Thiết bị Công nghiệp Hà Nội",
          "plannedProgress": 100,
          "actualProgress": 100,
          "status": "HOAN_THANH",
          "allocatedCapital": 210,
          "disbursedCapital": 210,
          "disbursementRate": 100,
          "note": "Nghiệm thu đạt chuẩn thi đấu thể thao học đường cấp quốc gia."
        },
        {
          "id": "c5-3",
          "name": "Gói thầu TB-03: Trang thiết bị phòng học thông minh, bảng tương tác và hệ thống thí nghiệm STEM",
          "contractor": "Công ty TNHH Thiết bị Giáo dục Tân Hà",
          "plannedProgress": 100,
          "actualProgress": 100,
          "status": "HOAN_THANH",
          "allocatedCapital": 120,
          "disbursedCapital": 115,
          "disbursementRate": 95.8,
          "note": "Đang hoàn tất thanh toán 5% giá trị bảo hành thiết bị."
        }
      ]
    },
    "settlementStage": {
      "settlementProgress": 98,
      "totalContractValue": 650,
      "totalAcceptedValue": 650,
      "totalSettledValue": 645,
      "settlementStatus": "HOAN_THANH",
      "items": [
        {
          "id": "cnt-5-1",
          "contractNo": "HĐ-GD-01/2023",
          "packageName": "Gói thầu XL-01: Khối nhà học chính và Thư viện",
          "contractor": "Công ty Cổ phần Xây dựng và Đầu tư Hưng Yên",
          "contractValue": 320,
          "acceptedValue": 320,
          "settledValue": 320,
          "settlementStatus": "DA_QUYET_TOAN",
          "notes": "Đã phê duyệt quyết toán vốn đầu tư hoàn thành."
        },
        {
          "id": "cnt-5-2",
          "contractNo": "HĐ-GD-02/2023",
          "packageName": "Gói thầu XL-02: Nhà đa năng, bể bơi và Ký túc xá",
          "contractor": "Công ty CP Xây lắp và Thiết bị Công nghiệp Hà Nội",
          "contractValue": 210,
          "acceptedValue": 210,
          "settledValue": 210,
          "settlementStatus": "DA_QUYET_TOAN",
          "notes": "Đã phê duyệt quyết toán vốn đầu tư hoàn thành."
        },
        {
          "id": "cnt-5-3",
          "contractNo": "HĐ-TB-03/2024",
          "packageName": "Gói thầu TB-03: Trang thiết bị giáo dục thông minh",
          "contractor": "Công ty TNHH Thiết bị Giáo dục Tân Hà",
          "contractValue": 120,
          "acceptedValue": 120,
          "settledValue": 115,
          "settlementStatus": "DANG_QUYET_TOAN",
          "notes": "Đang đối chiếu hồ sơ thanh toán 5 tỷ bảo hành còn lại."
        }
      ],
      "settlementNotes": "Hồ sơ quyết toán vốn A-B đã thẩm tra xong 99%, chuẩn bị tất toán tài khoản dự án."
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Đúng tiến độ",
      "bottleneckLocation": "Công trình đã hoàn thành bàn giao sử dụng",
      "leadDepartment": "Ban Quản lý dự án ĐTXD các công trình dân dụng và công nghiệp tỉnh",
      "cooperatingDepartments": [
        "Sở Giáo dục và Đào tạo",
        "Sở Tài chính"
      ],
      "detailedDifficulties": "Công trình vận hành giảng dạy tốt, môi trường học tập hiện đại cho học sinh tỉnh nhà.",
      "proposalsAndRecommendations": "Đề nghị Sở Tài chính khẩn trương ban hành quyết định phê duyệt quyết toán toàn bộ dự án.",
      "expediteHistory": []
    },
    "evaluation": {
      "generalAssessment": "Công trình hoàn thành đúng tiến độ cam kết trước thềm năm học mới 2026-2027; là điểm sáng về kiến trúc trường học tiêu biểu của tỉnh Hưng Yên.",
      "strengths": "Cơ sở vật chất khang trang, giải ngân đạt 99.2% kế hoạch; giáo viên và học sinh phấn khởi tiếp nhận cơ sở mới.",
      "drawbacks": "Khu vực bãi đỗ xe phụ huynh giờ tan tầm cần bố trí thêm phân luồng giao thông.",
      "direction": "Hoàn tất quyết toán 100% trong tháng 11/2026 và chuyển giao tài sản sang Sở GD&ĐT quản lý khai thác bền vững.",
      "evaluatedBy": "Lãnh đạo UBND tỉnh Hưng Yên",
      "evaluationDate": "10/10/2026"
    }
  },
  {
    "id": "proj-6",
    "code": "DA-GT-05",
    "name": "Dự án đường gom cao tốc Hà Nội - Hải Phòng (đoạn qua Xã Lạc Đạo và Xã Đình Dù)",
    "sector": "GIAO_THONG",
    "capitalSource": "NSNN",
    "investor": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
    "managingDept": "Sở Xây dựng",
    "district": "Xã Lạc Đạo, Xã Đình Dù",
    "totalInvestment": 1450,
    "disbursedAmount": 780,
    "progress": 54,
    "status": "CHAM_TIEN_DO",
    "currentStage": "GIAI_PHONG_MAT_BANG",
    "startDate": "2024-01-10",
    "finishDate": "2027-06-30",
    "landArea": 62,
    "landClearanceProgress": 68,
    "landClearanceArea": "42.1 ha / 62 ha",
    "landClearanceNote": "Vướng mắc 36 thửa đất nông nghiệp giao khoán tại Xã Lạc Đạo có tranh chấp ranh giới.",
    "bottlenecks": [
      "Tranh chấp nguồn gốc đất nông nghiệp Nghị định 64 tại Xã Lạc Đạo",
      "Chậm xác minh diện tích đất công ích xen kẹt"
    ],
    "milestones": [
      {
        "name": "Khởi công phân đoạn 1",
        "date": "2024-03-15",
        "status": "HOAN_THANH"
      },
      {
        "name": "Bàn giao 100% mặt bằng",
        "date": "2025-06-30",
        "status": "CHAM"
      }
    ],
    "legalDocs": [
      "Quyết định số 412/QĐ-UBND"
    ],
    "coordinates": [
      20.98,
      106.01
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "412/QĐ-UBND",
      "policyDecisionDate": "2023-08-15",
      "currentStep": "Bồi thường GPMB song song với thi công phân đoạn đã sạch",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 62,
      "surveyedArea": 62,
      "surveyedPercent": 100,
      "handedOverArea": 42.1,
      "handedOverPercent": 68,
      "totalPlots": 950,
      "surveyedPlots": 950,
      "handedOverPlots": 646,
      "compensationPlan": {
        "totalCompensationAmount": 380,
        "paidAmount": 265,
        "paidPercent": 69.7,
        "totalHouseholds": 340,
        "paidHouseholds": 284,
        "unresolvedHouseholds": 56,
        "resettlementArrangement": "Không có di dời nhà ở lớn, chủ yếu đền bù đất lúa."
      },
      "clearanceStatus": "CHAM_TIEN_DO",
      "clearanceNotes": "56 hộ tại Xã Lạc Đạo chưa nhận tiền bồi thường do tranh chấp ranh giới thửa đất.",
      "landTypes": {
        "agriculturalLand": 44.6,
        "residentialLand": 11.2,
        "publicLand": 6.2
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "62/62 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "48.4/62 ha",
          "percent": 78,
          "status": "VUONG_MAC",
          "note": "Vướng mắc một số thửa đất chưa đồng thuận đơn giá đất ở."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "231/340 hộ (42.1 ha)",
          "percent": 68,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 265 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Đã bảo vệ thi công 3/5 vị trí",
          "percent": 60,
          "status": "DANG_THUC_HIEN",
          "note": "Đang hoàn thiện hồ sơ cưỡng chế thu hồi đất theo đúng quy định pháp luật."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 48,
      "constructionPlanNotes": "Thi công ngắt quãng theo từng đoạn mặt bằng được bàn giao.",
      "items": [
        {
          "id": "c6-1",
          "name": "Gói thầu đường gom Km12 - Km18",
          "contractor": "Công ty XD Hưng Thịnh",
          "plannedProgress": 65,
          "actualProgress": 48,
          "status": "CHAM_TIEN_DO",
          "allocatedCapital": 1450,
          "disbursedCapital": 696,
          "disbursementRate": 48
        }
      ],
      "constructionStatus": "DUNG_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": true,
      "riskLevel": "CHAM_TIEN_DO",
      "delayedStage": "GIAI_PHONG_MAT_BANG",
      "delayedStageLabel": "Giải phóng mặt bằng đất nông nghiệp",
      "bottleneckLocation": "Khu vực đất nông nghiệp giáp ranh ga Lạc Đạo tại Xã Lạc Đạo",
      "leadDepartment": "UBND Xã Lạc Đạo",
      "cooperatingDepartments": [
        "Sở Nông nghiệp và Môi trường",
        "Sở Tài chính",
        "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
        "UBND Xã Đình Dù"
      ],
      "detailedDifficulties": "56 hộ dân Xã Lạc Đạo có tranh chấp mốc giới thửa đất theo bản đồ địa chính cũ; việc xác minh nguồn gốc đất lúa công ích xen kẹt kéo dài hơn 2 tháng chưa có biên bản chốt.",
      "proposalsAndRecommendations": "Đề nghị UBND Xã Lạc Đạo chủ trì phối hợp Sở Nông nghiệp và Môi trường lập tổ công tác đo đạc lại hiện trạng; tổ chức đối thoại công khai với các hộ dân trước ngày 15/11/2026.",
      "expediteHistory": [
        {
          "id": "exp-6-1",
          "date": "2026-09-10",
          "action": "Công văn số 310/UBND-TNMT",
          "signer": "Phó Chủ tịch UBND tỉnh",
          "content": "Yêu cầu UBND Xã Lạc Đạo dứt điểm xác minh nguồn gốc đất trước ngày 30/10/2026.",
          "feedbackDeadline": "2026-10-30"
        }
      ]
    },
    "unresolvedIssues": "Vướng 56 hộ tranh chấp nguồn gốc đất nông nghiệp tại Xã Lạc Đạo; mặt bằng bàn giao ngắt quãng.",
    "capitalBreakdown": {
      "centralBudget": 797.5,
      "localBudget": 652.5,
      "odaBudget": 0,
      "socialBudget": 0
    },
    "settlementStage": {
      "settlementProgress": 10,
      "totalContractValue": 1334,
      "totalAcceptedValue": 683.8,
      "totalSettledValue": 0,
      "settlementStatus": "CHUA_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-6-1",
          "contractNo": "HĐ-XL-01/DA-GT-05",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Công ty XD Hưng Thịnh",
          "contractValue": 942.5,
          "acceptedValue": 509,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-6-2",
          "contractNo": "HĐ-TB-02/DA-GT-05",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 319,
          "acceptedValue": 135.6,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-6-3",
          "contractNo": "HĐ-TV-03/DA-GT-05",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 72.5,
          "acceptedValue": 39.2,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Tiến độ thực hiện dự án bị chậm so với kế hoạch ban đầu do vướng mắc kéo dài trong công tác GPMB và hoàn thiện thủ tục. Cần sự vào cuộc quyết liệt của các cấp ngành.",
      "strengths": "Chủ đầu tư đã chủ động huy động nguồn vốn; đã hoàn thành phê duyệt thiết kế bản vẽ thi công và các thủ tục pháp lý cơ bản.",
      "drawbacks": "56 hộ dân Xã Lạc Đạo có tranh chấp mốc giới thửa đất theo bản đồ địa chính cũ; việc xác minh nguồn gốc đất lúa công ích xen kẹt kéo dài hơn 2 tháng chưa có biên bản chốt.",
      "direction": "Đề nghị UBND Xã Lạc Đạo chủ trì phối hợp Sở Nông nghiệp và Môi trường lập tổ công tác đo đạc lại hiện trạng; tổ chức đối thoại công khai với các hộ dân trước ngày 15/11/2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-7",
    "code": "DA-YT-01",
    "name": "Dự án xây dựng Bệnh viện Đa khoa tỉnh Hưng Yên cơ sở mới (Quy mô 1.200 giường bệnh)",
    "sector": "XAY_DUNG_DAN_DUNG",
    "capitalSource": "NSNN",
    "capitalBreakdown": {
      "centralBudget": 1200,
      "localBudget": 1050,
      "odaBudget": 0,
      "socialBudget": 0
    },
    "investor": "Ban Quản lý dự án ĐTXD các công trình dân dụng và công nghiệp tỉnh",
    "managingDept": "Sở Y tế",
    "district": "Phường Sơn Nam, Phường Phố Hiến",
    "totalInvestment": 2250,
    "disbursedAmount": 1820,
    "progress": 81,
    "status": "DANG_TRIEN_KHAI",
    "currentStage": "THI_CONG_XAY_DUNG",
    "startDate": "2023-04-10",
    "finishDate": "2027-06-30",
    "landArea": 25,
    "landClearanceProgress": 100,
    "landClearanceArea": "25 ha / 25 ha",
    "landClearanceNote": "Đã hoàn thành bàn giao 100% mặt bằng sạch ngay từ giai đoạn 1.",
    "bottlenecks": [],
    "unresolvedIssues": "Công tác lắp đặt thiết bị y tế phòng mổ và hệ thống khí y tế trung tâm đang triển khai đồng bộ.",
    "milestones": [
      {
        "name": "Khởi công móng tầng hầm",
        "date": "2023-04-10",
        "status": "HOAN_THANH"
      },
      {
        "name": "Cất nóc khối nhà điều trị nội trú 12 tầng",
        "date": "2024-10-15",
        "status": "HOAN_THANH"
      },
      {
        "name": "Hoàn thiện nội thất và hệ thống khí y tế",
        "date": "2025-12-30",
        "status": "DANG_LAM"
      },
      {
        "name": "Khánh thành và bàn giao đưa vào sử dụng",
        "date": "2027-06-30",
        "status": "CHUA_DEN"
      }
    ],
    "legalDocs": [
      "Nghị quyết số 120/NQ-HĐND tỉnh",
      "Quyết định số 1888/QĐ-UBND tỉnh"
    ],
    "coordinates": [
      20.648,
      106.052
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "120/NQ-HĐND",
      "policyDecisionDate": "2022-09-20",
      "currentStep": "Đang thi công hoàn thiện nội thất kỹ thuật cao và thẩm duyệt PCCC chuyên sâu",
      "procedureStatus": "HOAN_THANH",
      "procedureNotes": "Đầy đủ thủ tục pháp lý, thiết kế phòng mổ áp lực âm và chứng chỉ an toàn bức xạ X-quang, MRI."
    },
    "landClearanceStage": {
      "totalArea": 25,
      "surveyedArea": 25,
      "surveyedPercent": 100,
      "handedOverArea": 25,
      "handedOverPercent": 100,
      "totalPlots": 320,
      "surveyedPlots": 320,
      "handedOverPlots": 320,
      "landTypes": {
        "agriculturalLand": 21.5,
        "residentialLand": 2.5,
        "publicLand": 1
      },
      "compensationPlan": {
        "totalCompensationAmount": 185,
        "paidAmount": 185,
        "paidPercent": 100,
        "totalHouseholds": 180,
        "paidHouseholds": 180,
        "unresolvedHouseholds": 0,
        "resettlementArrangement": "Khu tái định cư Phường Phố Hiến đã bàn giao 24/24 lô đất ở có hạ tầng đồng bộ."
      },
      "clearanceStatus": "HOAN_THANH",
      "clearanceNotes": "Công tác GPMB hoàn thành sớm hơn 2 tháng so với kế hoạch cam kết.",
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "25/25 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "25/25 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "180/180 hộ (25 ha)",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã chi trả 185 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 81,
      "constructionPlanNotes": "Đang thi công ốp lát nội thất, trần nhôm, lắp đặt thang máy y tế và hệ thống BMS thông minh.",
      "constructionStatus": "DUNG_TIEN_DO",
      "items": [
        {
          "id": "c7-1",
          "name": "Gói thầu XL-01: Thi công Khối nhà khám và điều trị ngoại trú 5 tầng",
          "contractor": "Tổng công ty Đầu tư Phát triển Hạ tầng Đô thị UDIC",
          "plannedProgress": 95,
          "actualProgress": 95,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 680,
          "disbursedCapital": 646,
          "disbursementRate": 95,
          "note": "Đang nghiệm thu kỹ thuật bàn giao từng phòng khám chuyên khoa."
        },
        {
          "id": "c7-2",
          "name": "Gói thầu XL-02: Thi công Khối nhà điều trị nội trú 12 tầng quy mô 1.000 giường",
          "contractor": "Công ty Cổ phần Xây dựng Phục Hưng Holdings",
          "plannedProgress": 80,
          "actualProgress": 80,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 980,
          "disbursedCapital": 784,
          "disbursementRate": 80,
          "note": "Đang lắp đặt hệ thống khí y tế trung tâm và vách chống nhiễm khuẩn phòng mổ."
        },
        {
          "id": "c7-3",
          "name": "Gói thầu TB-03: Cung cấp, lắp đặt hệ thống điều hòa thông gió và PCCC tự động",
          "contractor": "Công ty CP Kỹ thuật Sigma Việt Nam",
          "plannedProgress": 75,
          "actualProgress": 70,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 590,
          "disbursedCapital": 390,
          "disbursementRate": 66,
          "note": "Hệ thống máy hút trung tâm và chiller giải nhiệt đang lắp đặt tại tầng kỹ thuật."
        }
      ]
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Đúng tiến độ",
      "bottleneckLocation": "Công trình thi công bám sát đường găng tiến độ",
      "leadDepartment": "Ban Quản lý dự án ĐTXD các công trình dân dụng và công nghiệp tỉnh",
      "cooperatingDepartments": [
        "Sở Y tế",
        "Sở Xây dựng",
        "Sở Tài chính"
      ],
      "detailedDifficulties": "Không có khó khăn vướng mắc lớn; công trường duy trì 350 công nhân và kỹ sư thi công an toàn.",
      "proposalsAndRecommendations": "Đề nghị Sở Y tế chuẩn bị phương án đào tạo nguồn nhân lực bác sĩ chuyên sâu và danh mục thiết bị y tế giai đoạn 2 để tiếp nhận chuyển giao.",
      "expediteHistory": []
    },
    "evaluation": {
      "generalAssessment": "Đây là dự án an sinh xã hội trọng điểm đặc biệt của tỉnh. Dự án triển khai mẫu mực, chất lượng xây lắp đảm bảo và giải ngân đạt trên 80% kế hoạch vốn.",
      "strengths": "Chủ đầu tư quản lý chất lượng nghiêm ngặt; không để phát sinh tai nạn lao động hay nợ đọng xây dựng cơ bản.",
      "drawbacks": "Cần tăng cường rà soát danh mục thiết bị y tế công nghệ cao tránh trùng lặp giữa các khoa phòng.",
      "direction": "Phấn đấu hoàn thành toàn bộ khối nhà trước ngày 30/12/2026; khánh thành vận hành chính thức chào mừng sự kiện lớn của tỉnh.",
      "evaluatedBy": "UBND tỉnh Hưng Yên",
      "evaluationDate": "15/10/2026"
    },
    "settlementStage": {
      "settlementProgress": 65,
      "totalContractValue": 2070,
      "totalAcceptedValue": 1653.1,
      "totalSettledValue": 0,
      "settlementStatus": "DANG_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-7-1",
          "contractNo": "HĐ-XL-01/DA-YT-01",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Tổng công ty Đầu tư Phát triển Hạ tầng Đô thị UDIC",
          "contractValue": 1462.5,
          "acceptedValue": 1184.6,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-7-2",
          "contractNo": "HĐ-TB-02/DA-YT-01",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 495,
          "acceptedValue": 377.4,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-7-3",
          "contractNo": "HĐ-TV-03/DA-YT-01",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 112.5,
          "acceptedValue": 91.1,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    }
  },
  {
    "id": "proj-8",
    "code": "DA-NN-01",
    "name": "Dự án Hệ thống Thủy lợi Bắc Hưng Hải (Đoạn qua tỉnh Hưng Yên)",
    "sector": "NONG_NGHIEP",
    "capitalSource": "NSNN",
    "capitalBreakdown": {
      "centralBudget": 2200,
      "localBudget": 1450,
      "odaBudget": 1000,
      "socialBudget": 0
    },
    "investor": "Sở Nông nghiệp và Môi trường",
    "managingDept": "Sở Nông nghiệp và Môi trường",
    "district": "Xã Văn Giang, Xã Yên Mỹ, Xã Khoái Châu, Xã Lạc Đạo",
    "totalInvestment": 4650,
    "disbursedAmount": 3120,
    "progress": 68,
    "status": "DANG_TRIEN_KHAI",
    "currentStage": "THI_CONG_XAY_DUNG",
    "startDate": "2023-01-15",
    "finishDate": "2027-12-31",
    "landArea": 145,
    "landClearanceProgress": 94,
    "landClearanceArea": "136.3 ha / 145 ha",
    "landClearanceNote": "Đã bàn giao 94% mặt bằng lòng dẫn và trạm bơm; còn vướng cục bộ 28 hộ đất ven sông Kim Sơn.",
    "bottlenecks": [
      "Xử lý ô nhiễm nguồn nước cục bộ và giải tỏa đăng đó, vó bè trái phép lòng sông"
    ],
    "unresolvedIssues": "Vướng 28 hộ lấn chiếm đất hành lang bảo vệ sông Kim Sơn; đang hoàn thiện cống Nghi Xuyên.",
    "milestones": [
      {
        "name": "Khởi công nạo vét lòng dẫn",
        "date": "2023-03-01",
        "status": "HOAN_THANH"
      },
      {
        "name": "Hợp long Cống Nghi Xuyên",
        "date": "2024-11-20",
        "status": "HOAN_THANH"
      },
      {
        "name": "Vận hành thử nghiệm Nhà máy xử lý nước thải",
        "date": "2025-10-30",
        "status": "DANG_LAM"
      },
      {
        "name": "Hoàn thành toàn bộ hệ thống",
        "date": "2027-12-31",
        "status": "CHUA_DEN"
      }
    ],
    "legalDocs": [
      "Quyết định số 896/QĐ-BNN-TL",
      "Quyết định số 1520/QĐ-UBND tỉnh Hưng Yên"
    ],
    "coordinates": [
      20.932,
      105.988
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "896/QĐ-BNN-TL",
      "policyDecisionDate": "2022-11-15",
      "currentStep": "Đang thi công xây lắp 4 tiểu dự án thành phần đồng loạt trên toàn tuyến",
      "procedureStatus": "HOAN_THANH",
      "procedureNotes": "Đã phê duyệt đầy đủ BCNCKT và thiết kế bản vẽ thi công các hạng mục cống, kè, nạo vét."
    },
    "landClearanceStage": {
      "totalArea": 145,
      "surveyedArea": 145,
      "surveyedPercent": 100,
      "handedOverArea": 136.3,
      "handedOverPercent": 94,
      "totalPlots": 2150,
      "surveyedPlots": 2150,
      "handedOverPlots": 2022,
      "landTypes": {
        "agriculturalLand": 110.5,
        "residentialLand": 21.8,
        "publicLand": 12.7
      },
      "compensationPlan": {
        "totalCompensationAmount": 780,
        "paidAmount": 733.2,
        "paidPercent": 94,
        "totalHouseholds": 980,
        "paidHouseholds": 952,
        "unresolvedHouseholds": 28,
        "resettlementArrangement": "Bố trí 2 khu tái định cư tại Xã Yên Mỹ và Xã Lạc Đạo. Đã bàn giao đất tái định cư cho 55/55 hộ đủ điều kiện."
      },
      "clearanceStatus": "DANG_THUC_HIEN",
      "clearanceNotes": "Còn 28 hộ lấn chiếm hành lang đê ven sông Kim Sơn đang được UBND xã tuyên truyền vận động tự tháo dỡ.",
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "145/145 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "145/145 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "921/980 hộ (136.3 ha)",
          "percent": 94,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 733.2 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 68,
      "constructionPlanNotes": "Đang đẩy nhanh thi công cống đầu mối Nghi Xuyên và hoàn thiện kè bờ sông Kim Sơn.",
      "constructionStatus": "DUNG_TIEN_DO",
      "items": [
        {
          "id": "c8-1",
          "name": "Gói thầu NX-01: Xây dựng Cống Nghi Xuyên mới và âu thuyền điều tiết lũ",
          "contractor": "Tổng công ty Xây dựng Nông nghiệp và PTNT (Vinaco)",
          "plannedProgress": 75,
          "actualProgress": 75,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 680,
          "disbursedCapital": 510,
          "disbursementRate": 75,
          "note": "Đã đổ bê tông buồng âu và lắp đặt 4 cửa van clape tự động."
        },
        {
          "id": "c8-2",
          "name": "Gói thầu NV-02: Nạo vét, khơi thông dòng chảy lòng dẫn sông Bắc Hưng Hải (đoạn 35km)",
          "contractor": "Công ty CP Tập đoàn Đầu tư Xây dựng Cường Thịnh Thi",
          "plannedProgress": 65,
          "actualProgress": 60,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 1420,
          "disbursedCapital": 852,
          "disbursementRate": 60,
          "note": "Đang nạo vét 5 dải cạn bằng tàu hút bùn công suất lớn."
        },
        {
          "id": "c8-3",
          "name": "Gói thầu XLNT-03: Xây dựng Trạm xử lý nước thải tập trung lưu vực Bắc Hưng Hải công suất 45.000 m3/ngày",
          "contractor": "Liên danh Công nghệ Môi trường Biwase - SFC",
          "plannedProgress": 50,
          "actualProgress": 42,
          "status": "CHAM_TIEN_DO",
          "allocatedCapital": 1650,
          "disbursedCapital": 693,
          "disbursementRate": 42,
          "note": "Chậm 20 ngày do nhập khẩu thiết bị máy thổi khí và giá thể vi sinh."
        },
        {
          "id": "c8-4",
          "name": "Gói thầu KS-04: Chỉnh trang cảnh quan, kè kiên cố hóa bờ sông Kim Sơn bảo vệ đê điều",
          "contractor": "Công ty Cổ phần Xây dựng Thủy lợi Hải Dương",
          "plannedProgress": 80,
          "actualProgress": 80,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 900,
          "disbursedCapital": 720,
          "disbursementRate": 80,
          "note": "Đã ép cọc bê tông dự ứng lực 12km kè bờ đứng."
        }
      ]
    },
    "subProjects": [
      {
        "id": "sub-bhh-1",
        "code": "DA-BHH-01",
        "name": "Dự án Cống Nghi Xuyên mới và âu thuyền điều tiết",
        "totalInvestment": 680,
        "progress": 75,
        "stage": "Thi công xây dựng",
        "status": "DANG_TRIEN_KHAI",
        "note": "Tiến độ tốt, dự kiến chặn dòng chạy thử trước mùa mưa lũ 2026."
      },
      {
        "id": "sub-bhh-2",
        "code": "DA-BHH-02",
        "name": "Dự án Cải tạo nạo vét lòng dẫn sông Bắc Hưng Hải",
        "totalInvestment": 1420,
        "progress": 60,
        "stage": "Thi công xây dựng",
        "status": "DANG_TRIEN_KHAI",
        "note": "Đạt khối lượng đào bùn 2.4 triệu m3/3.8 triệu m3 thiết kế."
      },
      {
        "id": "sub-bhh-3",
        "code": "DA-BHH-03",
        "name": "Dự án Xử lý nước thải tập trung lưu vực sông Bắc Hưng Hải",
        "totalInvestment": 1650,
        "progress": 42,
        "stage": "Thi công xây dựng",
        "status": "CHAM_TIEN_DO",
        "note": "Chậm thiết bị công nghệ xử lý sinh học, cần đôn đốc nhà thầu liên danh."
      },
      {
        "id": "sub-bhh-4",
        "code": "DA-BHH-04",
        "name": "Dự án Chỉnh trang sông Kim Sơn và kè chống sạt lở đê",
        "totalInvestment": 900,
        "progress": 80,
        "stage": "Thi công xây dựng",
        "status": "DANG_TRIEN_KHAI",
        "note": "Hoàn thiện lát mái ta-luy và trồng cây xanh cảnh quan hai bờ sông."
      }
    ],
    "expediteInfo": {
      "isDelayedOrRisk": true,
      "riskLevel": "NGUY_CO_CHAM",
      "delayedStage": "THI_CONG_XAY_DUNG",
      "delayedStageLabel": "Thi công trạm xử lý nước thải",
      "bottleneckLocation": "Trạm xử lý nước thải tập trung tại Xã Yên Mỹ",
      "leadDepartment": "Sở Nông nghiệp và Môi trường",
      "cooperatingDepartments": [
        "Sở Xây dựng",
        "Sở Tài chính",
        "UBND Xã Yên Mỹ"
      ],
      "detailedDifficulties": "Nhà thầu Liên danh Biwase - SFC chậm nhập khẩu dây chuyền thiết bị lọc màng MBR; vướng mặt bằng 28 hộ lấn chiếm mép bờ sông Kim Sơn.",
      "proposalsAndRecommendations": "Đề nghị Sở NN&MT làm việc cụ thể với Liên danh nhà thầu cam kết vận chuyển thiết bị về công trường trước ngày 15/11/2026; UBND Xã Yên Mỹ ra thông báo thời hạn tự tháo dỡ công trình lấn chiếm.",
      "expediteHistory": [
        {
          "id": "exp-bhh-1",
          "docNumber": "618/UBND-KT",
          "date": "2026-09-25",
          "action": "Công văn đôn đốc của Chủ tịch UBND tỉnh",
          "signer": "Lãnh đạo UBND tỉnh",
          "signerTitle": "Chủ tịch UBND tỉnh",
          "content": "Yêu cầu Sở Nông nghiệp và Môi trường khẩn trương tháo gỡ khó khăn về mặt bằng và nhập khẩu thiết bị, bảo đảm tiến độ cụm dự án Bắc Hưng Hải.",
          "targetDepts": [
            "Sở Nông nghiệp và Môi trường",
            "Sở Xây dựng",
            "UBND Xã Yên Mỹ"
          ],
          "procedureName": "Thi công xây dựng, hạ tầng kỹ thuật",
          "taskName": "Đẩy nhanh tiến độ gói thầu xử lý nước thải tập trung",
          "feedbackDeadline": "2026-11-20"
        }
      ]
    },
    "evaluation": {
      "generalAssessment": "Cụm dự án có ý nghĩa sống còn đối với thủy lợi và môi trường sinh thái toàn tỉnh Hưng Yên. Khối lượng các gói cống Nghi Xuyên và chỉnh trang sông Kim Sơn đạt rất tốt, cần tập trung dứt điểm gói trạm xử lý nước thải.",
      "strengths": "Cống Nghi Xuyên thi công vượt tiến độ 45 ngày; chất lượng bê tông và cơ khí cửa van đạt chuẩn kỹ thuật cao.",
      "drawbacks": "Gói xử lý nước thải còn bị động trong khâu chuỗi cung ứng thiết bị ngoại nhập; việc giải tỏa 28 hộ lấn chiếm mép sông Kim Sơn tại địa bàn xã còn chậm.",
      "direction": "Yêu cầu hoàn thành toàn bộ công tác nạo vét và hợp long cống Nghi Xuyên trong quý IV/2026; đưa Nhà máy xử lý nước thải vào vận hành thử nghiệm quý I/2027.",
      "evaluatedBy": "Tổ công tác đôn đốc dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    },
    "settlementStage": {
      "settlementProgress": 54,
      "totalContractValue": 4278,
      "totalAcceptedValue": 2827.2,
      "totalSettledValue": 0,
      "settlementStatus": "DANG_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-8-1",
          "contractNo": "HĐ-XL-01/DA-NN-01",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Tổng công ty Xây dựng Nông nghiệp và PTNT (Vinaco)",
          "contractValue": 3022.5,
          "acceptedValue": 2055.3,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-8-2",
          "contractNo": "HĐ-TB-02/DA-NN-01",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 1023,
          "acceptedValue": 613.8,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-8-3",
          "contractNo": "HĐ-TV-03/DA-NN-01",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 232.5,
          "acceptedValue": 158.1,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    }
  },
  {
    "id": "proj-9",
    "code": "DA-GT-06",
    "name": "Dự án xây dựng cầu vượt đường sắt và đường dẫn nối ĐT.382 với QL.5 (Xã Lạc Đạo)",
    "sector": "GIAO_THONG",
    "capitalSource": "NSNN",
    "investor": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
    "managingDept": "Sở Xây dựng",
    "district": "Xã Lạc Đạo",
    "totalInvestment": 1120,
    "disbursedAmount": 510,
    "progress": 46,
    "status": "CHAM_TIEN_DO",
    "currentStage": "THI_CONG_XAY_DUNG",
    "startDate": "2023-12-01",
    "finishDate": "2026-11-30",
    "landArea": 28,
    "landClearanceProgress": 75,
    "landClearanceArea": "21 ha / 28 ha",
    "landClearanceNote": "Còn vướng 2 vị trí mố cầu phía Bắc đường sắt Hà Nội - Hải Phòng.",
    "bottlenecks": [
      "Thỏa thuận phong tỏa chạy tàu để lao lắp dầm cầu vượt đường sắt",
      "Chậm di dời đường cáp thông tin tín hiệu đường sắt"
    ],
    "milestones": [
      {
        "name": "Khởi công cọc khoan nhồi",
        "date": "2024-02-15",
        "status": "HOAN_THANH"
      },
      {
        "name": "Lao dầm nhịp chính qua đường sắt",
        "date": "2025-08-30",
        "status": "CHAM"
      }
    ],
    "legalDocs": [
      "Quyết định số 718/QĐ-UBND"
    ],
    "coordinates": [
      20.975,
      106.03
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "718/QĐ-UBND",
      "policyDecisionDate": "2023-05-20",
      "currentStep": "Thi công cọc khoan nhồi và kết cấu phần dưới cầu vượt",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 28,
      "surveyedArea": 28,
      "surveyedPercent": 100,
      "handedOverArea": 21,
      "handedOverPercent": 75,
      "totalPlots": 310,
      "surveyedPlots": 310,
      "handedOverPlots": 232,
      "compensationPlan": {
        "totalCompensationAmount": 210,
        "paidAmount": 165,
        "paidPercent": 78.5,
        "totalHouseholds": 145,
        "paidHouseholds": 122,
        "unresolvedHouseholds": 23,
        "resettlementArrangement": "Khu tái định cư Xã Lạc Đạo đang bố trí giao đất cho 23 hộ."
      },
      "clearanceStatus": "CHAM_TIEN_DO",
      "clearanceNotes": "23 hộ chưa nhận đất tái định cư nên chưa bàn giao mặt bằng thi công mố phía Bắc.",
      "landTypes": {
        "agriculturalLand": 20.2,
        "residentialLand": 5,
        "publicLand": 2.8
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "28/28 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "23.8/28 ha",
          "percent": 85,
          "status": "VUONG_MAC",
          "note": "Vướng mắc một số thửa đất chưa đồng thuận đơn giá đất ở."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "109/145 hộ (21 ha)",
          "percent": 75,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 165 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Đã bảo vệ thi công 3/5 vị trí",
          "percent": 60,
          "status": "DANG_THUC_HIEN",
          "note": "Đang hoàn thiện hồ sơ cưỡng chế thu hồi đất theo đúng quy định pháp luật."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 42,
      "constructionPlanNotes": "Đã hoàn thành mố phía Nam, đang chờ mặt bằng mố phía Bắc.",
      "items": [
        {
          "id": "c9-1",
          "name": "Thi công móng mố trụ và lao lắp dầm Super T",
          "contractor": "Công ty CP Xây dựng Cầu 75",
          "plannedProgress": 60,
          "actualProgress": 42,
          "status": "CHAM_TIEN_DO",
          "allocatedCapital": 1120,
          "disbursedCapital": 470.4,
          "disbursementRate": 42
        }
      ],
      "constructionStatus": "CHAM_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": true,
      "riskLevel": "CHAM_TIEN_DO",
      "delayedStage": "THI_CONG_XAY_DUNG",
      "delayedStageLabel": "Thi công mố cầu & Thỏa thuận đường sắt",
      "bottleneckLocation": "Vị trí mố cầu phía Bắc đường sắt tại Xã Lạc Đạo",
      "leadDepartment": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
      "cooperatingDepartments": [
        "UBND Xã Lạc Đạo",
        "Sở Xây dựng",
        "Tổng công ty Đường sắt Việt Nam"
      ],
      "detailedDifficulties": "Chưa thống nhất được biểu đồ chạy tàu để cấp phép phong tỏa đường sắt lao dầm cầu; 23 hộ dân phía Bắc chưa nhận đất tái định cư.",
      "proposalsAndRecommendations": "Đề nghị UBND tỉnh làm việc với Bộ Giao thông Vận tải và Tổng công ty Đường sắt Việt Nam để thống nhất lịch phong tỏa thi công; chỉ đạo UBND Xã Lạc Đạo giao đất tái định cư trước ngày 20/11/2026.",
      "expediteHistory": [
        {
          "id": "exp-9-1",
          "date": "2026-09-05",
          "action": "Công văn số 425/UBND-GT",
          "signer": "Chủ tịch UBND tỉnh",
          "content": "Yêu cầu xử lý dứt điểm điểm nghẽn đường sắt tại Xã Lạc Đạo.",
          "feedbackDeadline": "2026-11-15"
        }
      ]
    },
    "unresolvedIssues": "Vướng mặt bằng mố cầu phía Bắc (23 hộ dân Xã Lạc Đạo); chưa cấp phép phong tỏa đường sắt lao dầm.",
    "capitalBreakdown": {
      "centralBudget": 616,
      "localBudget": 504,
      "odaBudget": 0,
      "socialBudget": 0
    },
    "settlementStage": {
      "settlementProgress": 37,
      "totalContractValue": 1030.4,
      "totalAcceptedValue": 440.8,
      "totalSettledValue": 0,
      "settlementStatus": "DANG_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-9-1",
          "contractNo": "HĐ-XL-01/DA-GT-06",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Công ty CP Xây dựng Cầu 75",
          "contractValue": 728,
          "acceptedValue": 334.9,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-9-2",
          "contractNo": "HĐ-TB-02/DA-GT-06",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 246.4,
          "acceptedValue": 80.1,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-9-3",
          "contractNo": "HĐ-TV-03/DA-GT-06",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 56,
          "acceptedValue": 25.8,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Tiến độ thực hiện dự án bị chậm so với kế hoạch ban đầu do vướng mắc kéo dài trong công tác GPMB và hoàn thiện thủ tục. Cần sự vào cuộc quyết liệt của các cấp ngành.",
      "strengths": "Chủ đầu tư đã chủ động huy động nguồn vốn; đã hoàn thành phê duyệt thiết kế bản vẽ thi công và các thủ tục pháp lý cơ bản.",
      "drawbacks": "Chưa thống nhất được biểu đồ chạy tàu để cấp phép phong tỏa đường sắt lao dầm cầu; 23 hộ dân phía Bắc chưa nhận đất tái định cư.",
      "direction": "Đề nghị UBND tỉnh làm việc với Bộ Giao thông Vận tải và Tổng công ty Đường sắt Việt Nam để thống nhất lịch phong tỏa thi công; chỉ đạo UBND Xã Lạc Đạo giao đất tái định cư trước ngày 20/11/2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-10",
    "code": "DA-NN-02",
    "name": "Dự án kiên cố hóa kênh tưới tiêu liên xã phục vụ vùng chuyên canh cây ăn quả Xã Khoái Châu",
    "sector": "NONG_NGHIEP",
    "capitalSource": "NSNN",
    "investor": "Sở Nông nghiệp và Môi trường",
    "managingDept": "Sở Nông nghiệp và Môi trường",
    "district": "Xã Khoái Châu, Xã Dân Tiến",
    "totalInvestment": 380,
    "disbursedAmount": 380,
    "progress": 100,
    "status": "HOAN_THANH",
    "currentStage": "HOAN_THANH",
    "startDate": "2023-10-15",
    "finishDate": "2025-11-30",
    "landArea": 18,
    "landClearanceProgress": 100,
    "landClearanceArea": "18 ha / 18 ha",
    "landClearanceNote": "100% người dân tự nguyện hiến đất làm kênh mương.",
    "bottlenecks": [],
    "milestones": [
      {
        "name": "Khởi công xây dựng",
        "date": "2023-10-15",
        "status": "HOAN_THANH"
      },
      {
        "name": "Nghiệm thu đưa vào tưới tiêu",
        "date": "2025-11-30",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "QĐ số 512/QĐ-UBND"
    ],
    "coordinates": [
      20.79,
      106.01
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "512/QĐ-UBND",
      "policyDecisionDate": "2023-04-10",
      "currentStep": "Đã hoàn thành quyết toán và bàn giao cho Công ty TNHH MTV Khai thác CTTL quản lý",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 18,
      "surveyedArea": 18,
      "surveyedPercent": 100,
      "handedOverArea": 18,
      "handedOverPercent": 100,
      "totalPlots": 260,
      "surveyedPlots": 260,
      "handedOverPlots": 260,
      "compensationPlan": {
        "totalCompensationAmount": 35,
        "paidAmount": 35,
        "paidPercent": 100,
        "totalHouseholds": 190,
        "paidHouseholds": 190,
        "unresolvedHouseholds": 0,
        "resettlementArrangement": "Không có tái định cư."
      },
      "clearanceStatus": "HOAN_THANH",
      "clearanceNotes": "Hoàn tất 100%.",
      "landTypes": {
        "agriculturalLand": 13,
        "residentialLand": 3.2,
        "publicLand": 1.8
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "18/18 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "18/18 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "190/190 hộ (18 ha)",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã chi trả 35 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 100,
      "constructionPlanNotes": "Đã hoàn thành bàn giao đưa vào phục vụ vụ tưới tiêu đông xuân.",
      "items": [
        {
          "id": "c10-1",
          "name": "Kiên cố hóa 22km kênh bê tông đúc sẵn",
          "contractor": "Công ty CP Thủy lợi Hưng Yên",
          "plannedProgress": 100,
          "actualProgress": 100,
          "status": "HOAN_THANH",
          "allocatedCapital": 380,
          "disbursedCapital": 380,
          "disbursementRate": 100
        }
      ],
      "constructionStatus": "HOAN_THANH"
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Hoàn thành",
      "bottleneckLocation": "Đã vận hành",
      "leadDepartment": "Sở Nông nghiệp và Môi trường",
      "cooperatingDepartments": [
        "UBND Xã Khoái Châu"
      ],
      "detailedDifficulties": "Công trình vận hành hiệu quả cao.",
      "proposalsAndRecommendations": "Bảo dưỡng định kỳ các cống đóng mở.",
      "expediteHistory": []
    },
    "unresolvedIssues": "Công trình đã hoàn thành bàn giao; vận hành tốt",
    "capitalBreakdown": {
      "centralBudget": 209,
      "localBudget": 171,
      "odaBudget": 0,
      "socialBudget": 0
    },
    "settlementStage": {
      "settlementProgress": 100,
      "totalContractValue": 349.6,
      "totalAcceptedValue": 349.6,
      "totalSettledValue": 349.6,
      "settlementStatus": "HOAN_THANH",
      "items": [
        {
          "id": "cnt-proj-10-1",
          "contractNo": "HĐ-XL-01/DA-NN-02",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Công ty CP Thủy lợi Hưng Yên",
          "contractValue": 247,
          "acceptedValue": 247,
          "settledValue": 247,
          "settlementStatus": "DA_QUYET_TOAN",
          "notes": "Đã được Sở Tài chính thẩm tra và phê duyệt quyết toán vốn đầu tư."
        },
        {
          "id": "cnt-proj-10-2",
          "contractNo": "HĐ-TB-02/DA-NN-02",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 83.6,
          "acceptedValue": 83.6,
          "settledValue": 83.6,
          "settlementStatus": "DA_QUYET_TOAN",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-10-3",
          "contractNo": "HĐ-TV-03/DA-NN-02",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 19,
          "acceptedValue": 19,
          "settledValue": 19,
          "settlementStatus": "DA_QUYET_TOAN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Công trình đã hoàn thành, nghiệm thu đưa vào khai thác sử dụng và quyết toán 100% theo quy định."
    },
    "evaluation": {
      "generalAssessment": "Dự án được triển khai cơ bản bám sát kế hoạch tiến độ; công tác phối hợp giữa Chủ đầu tư và chính quyền địa phương diễn ra đồng bộ, hiệu quả.",
      "strengths": "Mặt bằng sạch bàn giao đúng mốc thời gian cam kết; nhà thầu tập trung tối đa nhân lực, máy móc thi công 3 ca liên tục, đảm bảo an toàn lao động và chất lượng công trình.",
      "drawbacks": "Thời tiết mưa bão cục bộ làm ảnh hưởng một phần đến công tác đào đắp nền, cần tiếp tục đẩy nhanh giải ngân vốn.",
      "direction": "Tiếp tục duy trì nhịp độ thi công; thực hiện nghiệm thu cuốn chiếu từng hạng mục để đẩy nhanh tỷ lệ giải ngân vốn năm 2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-11",
    "code": "DA-GT-07",
    "name": "Dự án xây dựng tuyến đường gom kết nối KCN Thăng Long II với QL.5 (Xã Yên Mỹ và Xã Liêu Xá)",
    "sector": "GIAO_THONG",
    "capitalSource": "NSNN",
    "investor": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
    "managingDept": "Sở Xây dựng",
    "district": "Xã Yên Mỹ, Xã Liêu Xá",
    "totalInvestment": 1680,
    "disbursedAmount": 890,
    "progress": 52,
    "status": "CHAM_TIEN_DO",
    "currentStage": "GIAI_PHONG_MAT_BANG",
    "startDate": "2024-02-15",
    "finishDate": "2027-04-30",
    "landArea": 48,
    "landClearanceProgress": 65,
    "landClearanceArea": "31.2 ha / 48 ha",
    "landClearanceNote": "Còn vướng mắc 31 hộ dân thôn Liêu Hạ tại Xã Liêu Xá chưa nhận tiền bồi thường đất thổ cư.",
    "bottlenecks": [
      "31 hộ dân chưa đồng thuận về phương án giá đất cụ thể",
      "Vướng di dời hệ thống viễn thông ngầm"
    ],
    "milestones": [
      {
        "name": "Khởi công gói thầu 1",
        "date": "2024-05-10",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Quyết định số 310/QĐ-UBND"
    ],
    "coordinates": [
      20.89,
      106.02
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "310/QĐ-UBND",
      "policyDecisionDate": "2023-09-12",
      "currentStep": "Bồi thường GPMB phân đoạn qua Xã Liêu Xá",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 48,
      "surveyedArea": 48,
      "surveyedPercent": 100,
      "handedOverArea": 31.2,
      "handedOverPercent": 65,
      "totalPlots": 620,
      "surveyedPlots": 620,
      "handedOverPlots": 403,
      "compensationPlan": {
        "totalCompensationAmount": 420,
        "paidAmount": 275,
        "paidPercent": 65.5,
        "totalHouseholds": 280,
        "paidHouseholds": 249,
        "unresolvedHouseholds": 31,
        "resettlementArrangement": "Khu tái định cư Xã Liêu Xá đang thi công lu lèn mặt đường."
      },
      "clearanceStatus": "CHAM_TIEN_DO",
      "clearanceNotes": "31 hộ dân kiến nghị xem xét lại nguồn gốc đất ao vườn liền kề.",
      "landTypes": {
        "agriculturalLand": 34.6,
        "residentialLand": 8.6,
        "publicLand": 4.8
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "48/48 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "36/48 ha",
          "percent": 75,
          "status": "VUONG_MAC",
          "note": "Vướng mắc một số thửa đất chưa đồng thuận đơn giá đất ở."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "182/280 hộ (31.2 ha)",
          "percent": 65,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 275 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Đã bảo vệ thi công 3/5 vị trí",
          "percent": 60,
          "status": "DANG_THUC_HIEN",
          "note": "Đang hoàn thiện hồ sơ cưỡng chế thu hồi đất theo đúng quy định pháp luật."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 45,
      "constructionPlanNotes": "Thi công đắp nền K95 đoạn đã sạch mặt bằng.",
      "items": [],
      "constructionStatus": "DUNG_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": true,
      "riskLevel": "CHAM_TIEN_DO",
      "delayedStage": "GIAI_PHONG_MAT_BANG",
      "delayedStageLabel": "Giải phóng mặt bằng đất ở",
      "bottleneckLocation": "Khu dân cư thôn Liêu Hạ tại Xã Liêu Xá",
      "leadDepartment": "UBND Xã Liêu Xá",
      "cooperatingDepartments": [
        "Sở Nông nghiệp và Môi trường",
        "Sở Tài chính",
        "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
        "UBND Xã Yên Mỹ"
      ],
      "detailedDifficulties": "31 hộ dân thôn Liêu Hạ chưa nhất trí với phương án bồi thường đất vườn liền kề đất ở; chậm tiến độ xây dựng hạ tầng khu tái định cư Xã Liêu Xá.",
      "proposalsAndRecommendations": "Đề nghị UBND Xã Liêu Xá tổ chức rà soát hồ sơ địa chính, tham mưu phương án áp dụng chính sách hỗ trợ theo Luật Đất đai 2024; hoàn thành khu tái định cư trước 30/11/2026.",
      "expediteHistory": [
        {
          "id": "exp-11-1",
          "date": "2026-09-18",
          "action": "Công văn đôn đốc số 388/UBND-KT",
          "signer": "Phó Chủ tịch UBND tỉnh",
          "content": "Chỉ đạo xử lý vướng mắc đất vườn tại Xã Liêu Xá.",
          "feedbackDeadline": "2026-11-10"
        }
      ]
    },
    "unresolvedIssues": "Vướng 31 hộ thôn Liêu Hạ tại Xã Liêu Xá chưa nhận bồi thường đất ở; chậm hạ tầng tái định cư.",
    "capitalBreakdown": {
      "centralBudget": 924,
      "localBudget": 756,
      "odaBudget": 0,
      "socialBudget": 0
    },
    "settlementStage": {
      "settlementProgress": 10,
      "totalContractValue": 1545.6,
      "totalAcceptedValue": 759.3,
      "totalSettledValue": 0,
      "settlementStatus": "CHUA_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-11-1",
          "contractNo": "HĐ-XL-01/DA-GT-07",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Tổng công ty Xây dựng số 1 (CC1)",
          "contractValue": 1092,
          "acceptedValue": 567.8,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-11-2",
          "contractNo": "HĐ-TB-02/DA-GT-07",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 369.6,
          "acceptedValue": 147.8,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-11-3",
          "contractNo": "HĐ-TV-03/DA-GT-07",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 84,
          "acceptedValue": 43.7,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Tiến độ thực hiện dự án bị chậm so với kế hoạch ban đầu do vướng mắc kéo dài trong công tác GPMB và hoàn thiện thủ tục. Cần sự vào cuộc quyết liệt của các cấp ngành.",
      "strengths": "Chủ đầu tư đã chủ động huy động nguồn vốn; đã hoàn thành phê duyệt thiết kế bản vẽ thi công và các thủ tục pháp lý cơ bản.",
      "drawbacks": "31 hộ dân thôn Liêu Hạ chưa nhất trí với phương án bồi thường đất vườn liền kề đất ở; chậm tiến độ xây dựng hạ tầng khu tái định cư Xã Liêu Xá.",
      "direction": "Đề nghị UBND Xã Liêu Xá tổ chức rà soát hồ sơ địa chính, tham mưu phương án áp dụng chính sách hỗ trợ theo Luật Đất đai 2024; hoàn thành khu tái định cư trước 30/11/2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-12",
    "code": "DA-GT-08",
    "name": "Dự án nâng cấp, mở rộng đường ĐT.376 (đoạn qua Xã Khoái Châu và Xã Tân Dân)",
    "sector": "GIAO_THONG",
    "capitalSource": "NSNN",
    "investor": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
    "managingDept": "Sở Xây dựng",
    "district": "Xã Khoái Châu, Xã Dân Tiến",
    "totalInvestment": 980,
    "disbursedAmount": 760,
    "progress": 82,
    "status": "DANG_TRIEN_KHAI",
    "currentStage": "THI_CONG_XAY_DUNG",
    "startDate": "2023-09-20",
    "finishDate": "2026-09-30",
    "landArea": 26,
    "landClearanceProgress": 98,
    "landClearanceArea": "25.5 ha / 26 ha",
    "landClearanceNote": "Đã bàn giao cơ bản toàn tuyến.",
    "bottlenecks": [],
    "milestones": [
      {
        "name": "Khởi công",
        "date": "2023-09-20",
        "status": "HOAN_THANH"
      },
      {
        "name": "Thảm nhựa phân đoạn 1",
        "date": "2025-05-15",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Quyết định số 198/QĐ-UBND"
    ],
    "coordinates": [
      20.81,
      106
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "198/QĐ-UBND",
      "policyDecisionDate": "2023-03-15",
      "currentStep": "Thi công thảm bê tông nhựa hạt mịn và sơn vạch kẻ đường",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 26,
      "surveyedArea": 26,
      "surveyedPercent": 100,
      "handedOverArea": 25.5,
      "handedOverPercent": 98,
      "totalPlots": 380,
      "surveyedPlots": 380,
      "handedOverPlots": 372,
      "compensationPlan": {
        "totalCompensationAmount": 140,
        "paidAmount": 138,
        "paidPercent": 98.5,
        "totalHouseholds": 210,
        "paidHouseholds": 206,
        "unresolvedHouseholds": 4,
        "resettlementArrangement": "Không vướng."
      },
      "clearanceStatus": "HOAN_THANH",
      "clearanceNotes": "Hoàn tất.",
      "landTypes": {
        "agriculturalLand": 18.7,
        "residentialLand": 4.7,
        "publicLand": 2.6
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "26/26 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "26/26 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "206/210 hộ (25.5 ha)",
          "percent": 98,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 138 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 82,
      "constructionPlanNotes": "Đang thi công rãnh thoát nước và hệ thống an toàn giao thông.",
      "items": [
        {
          "id": "c12-1",
          "name": "Nâng cấp mặt đường ĐT.376",
          "contractor": "Công ty CP XD GT Hưng Yên",
          "plannedProgress": 80,
          "actualProgress": 82,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 980,
          "disbursedCapital": 803.6,
          "disbursementRate": 82
        }
      ],
      "constructionStatus": "DUNG_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Đúng tiến độ",
      "bottleneckLocation": "Thông suốt",
      "leadDepartment": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
      "cooperatingDepartments": [
        "UBND Xã Khoái Châu"
      ],
      "detailedDifficulties": "Thi công đạt chất lượng tốt.",
      "proposalsAndRecommendations": "Đảm bảo thông xe trước ngày 30/9/2026.",
      "expediteHistory": []
    },
    "unresolvedIssues": "Không có vướng mắc lớn; đúng tiến độ",
    "capitalBreakdown": {
      "centralBudget": 539,
      "localBudget": 441,
      "odaBudget": 0,
      "socialBudget": 0
    },
    "settlementStage": {
      "settlementProgress": 66,
      "totalContractValue": 901.6,
      "totalAcceptedValue": 729.6,
      "totalSettledValue": 0,
      "settlementStatus": "DANG_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-12-1",
          "contractNo": "HĐ-XL-01/DA-GT-08",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Công ty CP XD GT Hưng Yên",
          "contractValue": 637,
          "acceptedValue": 522.3,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-12-2",
          "contractNo": "HĐ-TB-02/DA-GT-08",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 215.6,
          "acceptedValue": 167.1,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-12-3",
          "contractNo": "HĐ-TV-03/DA-GT-08",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 49,
          "acceptedValue": 40.2,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Dự án được triển khai cơ bản bám sát kế hoạch tiến độ; công tác phối hợp giữa Chủ đầu tư và chính quyền địa phương diễn ra đồng bộ, hiệu quả.",
      "strengths": "Mặt bằng sạch bàn giao đúng mốc thời gian cam kết; nhà thầu tập trung tối đa nhân lực, máy móc thi công 3 ca liên tục, đảm bảo an toàn lao động và chất lượng công trình.",
      "drawbacks": "Thời tiết mưa bão cục bộ làm ảnh hưởng một phần đến công tác đào đắp nền, cần tiếp tục đẩy nhanh giải ngân vốn.",
      "direction": "Tiếp tục duy trì nhịp độ thi công; thực hiện nghiệm thu cuốn chiếu từng hạng mục để đẩy nhanh tỷ lệ giải ngân vốn năm 2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-13",
    "code": "DA-DD-03",
    "name": "Bệnh viện Đa khoa tỉnh Hưng Yên cơ sở mới quy mô 1.200 giường bệnh",
    "sector": "XAY_DUNG_DAN_DUNG",
    "capitalSource": "NSNN",
    "investor": "Ban Quản lý dự án ĐTXD các công trình dân dụng và công nghiệp tỉnh",
    "managingDept": "Sở Y tế",
    "district": "Phường Phố Hiến",
    "totalInvestment": 2650,
    "disbursedAmount": 1980,
    "progress": 75,
    "status": "DANG_TRIEN_KHAI",
    "currentStage": "THI_CONG_XAY_DUNG",
    "startDate": "2023-02-15",
    "finishDate": "2026-10-31",
    "landArea": 14.5,
    "landClearanceProgress": 100,
    "landClearanceArea": "14.5 ha / 14.5 ha",
    "landClearanceNote": "100% GPMB sạch bàn giao.",
    "bottlenecks": [],
    "milestones": [
      {
        "name": "Cất nóc khối nhà cấp cứu và ngoại khoa",
        "date": "2024-10-25",
        "status": "HOAN_THANH"
      },
      {
        "name": "Lắp đặt hệ thống khí y tế trung tâm",
        "date": "2026-03-30",
        "status": "DANG_LAM"
      }
    ],
    "legalDocs": [
      "Quyết định số 102/QĐ-UBND"
    ],
    "coordinates": [
      20.67,
      106.06
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "102/QĐ-UBND",
      "policyDecisionDate": "2022-01-20",
      "currentStep": "Thi công hoàn thiện phòng mổ áp lực dương và các tầng nội trú",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 14.5,
      "surveyedArea": 14.5,
      "surveyedPercent": 100,
      "handedOverArea": 14.5,
      "handedOverPercent": 100,
      "totalPlots": 110,
      "surveyedPlots": 110,
      "handedOverPlots": 110,
      "compensationPlan": {
        "totalCompensationAmount": 115,
        "paidAmount": 115,
        "paidPercent": 100,
        "totalHouseholds": 75,
        "paidHouseholds": 75,
        "unresolvedHouseholds": 0,
        "resettlementArrangement": "Hoàn tất."
      },
      "clearanceStatus": "HOAN_THANH",
      "clearanceNotes": "Mặt bằng sạch.",
      "landTypes": {
        "agriculturalLand": 10.4,
        "residentialLand": 2.6,
        "publicLand": 1.5
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "14.5/14.5 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "14.5/14.5 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "75/75 hộ (14.5 ha)",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã chi trả 115 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 75,
      "constructionPlanNotes": "Đang lắp đặt hệ thống cơ điện lạnh, máy chụp MRI, CT Scanner.",
      "items": [
        {
          "id": "c13-1",
          "name": "Xây dựng khối nhà trung tâm 9 tầng",
          "contractor": "Tổng công ty Xây dựng Hà Nội",
          "plannedProgress": 73,
          "actualProgress": 75,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 2650,
          "disbursedCapital": 1987.5,
          "disbursementRate": 75
        }
      ],
      "constructionStatus": "DUNG_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Đúng tiến độ",
      "bottleneckLocation": "Đúng tiến độ",
      "leadDepartment": "Ban Quản lý dự án ĐTXD các công trình dân dụng và công nghiệp tỉnh",
      "cooperatingDepartments": [
        "Sở Y tế",
        "Sở Xây dựng"
      ],
      "detailedDifficulties": "Công trình thi công bám sát mốc tiến độ.",
      "proposalsAndRecommendations": "Tập trung hoàn thiện hồ sơ nghiệm thu phòng cháy chữa cháy.",
      "expediteHistory": []
    },
    "unresolvedIssues": "Không có vướng mắc; đảm bảo khánh thành vào tháng 10/2026",
    "capitalBreakdown": {
      "centralBudget": 1457.5,
      "localBudget": 1192.5,
      "odaBudget": 0,
      "socialBudget": 0
    },
    "settlementStage": {
      "settlementProgress": 60,
      "totalContractValue": 2438,
      "totalAcceptedValue": 1792.1,
      "totalSettledValue": 0,
      "settlementStatus": "DANG_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-13-1",
          "contractNo": "HĐ-XL-01/DA-DD-03",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Tổng công ty Xây dựng Hà Nội",
          "contractValue": 1722.5,
          "acceptedValue": 1291.9,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-13-2",
          "contractNo": "HĐ-TB-02/DA-DD-03",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 583,
          "acceptedValue": 400.8,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-13-3",
          "contractNo": "HĐ-TV-03/DA-DD-03",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 132.5,
          "acceptedValue": 99.4,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Dự án được triển khai cơ bản bám sát kế hoạch tiến độ; công tác phối hợp giữa Chủ đầu tư và chính quyền địa phương diễn ra đồng bộ, hiệu quả.",
      "strengths": "Mặt bằng sạch bàn giao đúng mốc thời gian cam kết; nhà thầu tập trung tối đa nhân lực, máy móc thi công 3 ca liên tục, đảm bảo an toàn lao động và chất lượng công trình.",
      "drawbacks": "Thời tiết mưa bão cục bộ làm ảnh hưởng một phần đến công tác đào đắp nền, cần tiếp tục đẩy nhanh giải ngân vốn.",
      "direction": "Tiếp tục duy trì nhịp độ thi công; thực hiện nghiệm thu cuốn chiếu từng hạng mục để đẩy nhanh tỷ lệ giải ngân vốn năm 2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-14",
    "code": "DA-DD-04",
    "name": "Dự án Khu liên hợp văn hóa, thể thao và bảo tàng tỉnh Hưng Yên",
    "sector": "XAY_DUNG_DAN_DUNG",
    "capitalSource": "NSNN",
    "investor": "Ban Quản lý dự án ĐTXD các công trình dân dụng và công nghiệp tỉnh",
    "managingDept": "Sở Văn hóa, Thể thao và Du lịch",
    "district": "Phường Phố Hiến",
    "totalInvestment": 1850,
    "disbursedAmount": 220,
    "progress": 15,
    "status": "CHUAN_BI_DAU_TU",
    "currentStage": "THU_TUC_DAU_TU",
    "startDate": "2025-03-01",
    "finishDate": "2028-10-30",
    "landArea": 45,
    "landClearanceProgress": 18,
    "landClearanceArea": "8.1 ha / 45 ha",
    "landClearanceNote": "Đang cắm mốc ranh giới quy hoạch 1/500.",
    "bottlenecks": [
      "Thiết kế kiến trúc phương án mái vòm sân vận động phải xin ý kiến chuyên gia",
      "Chậm hoàn thành thẩm định ĐTM tại Sở Nông nghiệp và Môi trường"
    ],
    "milestones": [
      {
        "name": "Chấp thuận chủ trương đầu tư",
        "date": "2024-09-15",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Nghị quyết HĐND số 66/NQ-HĐND"
    ],
    "coordinates": [
      20.662,
      106.055
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "66/NQ-HĐND",
      "policyDecisionDate": "2024-09-15",
      "currentStep": "Thi tuyển phương án kiến trúc nhà thi đấu và thẩm định ĐTM",
      "procedureStatus": "DANG_THUC_HIEN",
      "procedures": [
        {
          "id": "p14-1",
          "order": 1,
          "name": "Thủ tục 1: Chấp thuận chủ trương đầu tư",
          "status": "HOAN_THANH_DUNG_HAN",
          "statusLabel": "Đã hoàn thành đúng hạn",
          "deadline": "30/09/2024",
          "completedDate": "15/09/2024",
          "taskCount": 2,
          "updatedTaskCount": 2,
          "completedTaskCount": 2,
          "leadDept": "Ban Quản lý dự án ĐTXD các công trình dân dụng và công nghiệp tỉnh",
          "coDepts": [
            "Sở Tài chính"
          ],
          "directDocsCount": 1,
          "tasks": []
        },
        {
          "id": "p14-2",
          "order": 2,
          "name": "Thủ tục 2: Lập và phê duyệt đồ án quy hoạch 1/500",
          "status": "HOAN_THANH_DUNG_HAN",
          "statusLabel": "Đã hoàn thành đúng hạn",
          "deadline": "15/05/2025",
          "completedDate": "10/04/2025",
          "taskCount": 3,
          "updatedTaskCount": 3,
          "completedTaskCount": 3,
          "leadDept": "Ban Quản lý dự án ĐTXD các công trình dân dụng và công nghiệp tỉnh",
          "coDepts": [
            "Sở Xây dựng"
          ],
          "directDocsCount": 0,
          "tasks": []
        },
        {
          "id": "p14-3",
          "order": 3,
          "name": "Thủ tục 3: Thẩm định ĐTM và bảo vệ môi trường",
          "status": "CHAM_TIEN_DO",
          "statusLabel": "Chậm tiến độ",
          "deadline": "30/10/2025",
          "taskCount": 1,
          "updatedTaskCount": 1,
          "completedTaskCount": 0,
          "leadDept": "Ban Quản lý dự án ĐTXD các công trình dân dụng và công nghiệp tỉnh",
          "coDepts": [
            "Sở Nông nghiệp và Môi trường"
          ],
          "directDocsCount": 2,
          "tasks": []
        }
      ]
    },
    "landClearanceStage": {
      "totalArea": 45,
      "surveyedArea": 45,
      "surveyedPercent": 100,
      "handedOverArea": 8.1,
      "handedOverPercent": 18,
      "totalPlots": 580,
      "surveyedPlots": 580,
      "handedOverPlots": 104,
      "compensationPlan": {
        "totalCompensationAmount": 320,
        "paidAmount": 60,
        "paidPercent": 18.7,
        "totalHouseholds": 240,
        "paidHouseholds": 45,
        "unresolvedHouseholds": 195,
        "resettlementArrangement": "Khu tái định cư đang lập dự án."
      },
      "clearanceStatus": "DANG_THUC_HIEN",
      "clearanceNotes": "Đang kiểm kê ranh giới.",
      "landTypes": {
        "agriculturalLand": 32.4,
        "residentialLand": 8.1,
        "publicLand": 4.5
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "45/45 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "45/45 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "43/240 hộ (8.1 ha)",
          "percent": 18,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 60 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 0,
      "constructionPlanNotes": "Chưa khởi công thi công.",
      "items": [],
      "constructionStatus": "CHUA_KHOI_CONG"
    },
    "expediteInfo": {
      "isDelayedOrRisk": true,
      "riskLevel": "CHAM_TIEN_DO",
      "delayedStage": "THU_TUC_DAU_TU",
      "delayedStageLabel": "Thủ tục thẩm định ĐTM & Kiến trúc",
      "bottleneckLocation": "Vướng khâu thẩm định ĐTM tại Sở Nông nghiệp và Môi trường và thẩm định kiến trúc mái vòm tại Sở Xây dựng",
      "leadDepartment": "Ban Quản lý dự án ĐTXD các công trình dân dụng và công nghiệp tỉnh",
      "cooperatingDepartments": [
        "Sở Nông nghiệp và Môi trường",
        "Sở Xây dựng",
        "Sở Văn hóa, Thể thao và Du lịch",
        "UBND Phường Phố Hiến"
      ],
      "detailedDifficulties": "Hồ sơ đánh giá tác động môi trường xử lý nước thải sân vận động chưa đạt yêu cầu; việc thẩm định kết cấu giàn không gian mái vòm vượt khẩu độ cần thêm ý kiến chuyên gia Bộ Xây dựng.",
      "proposalsAndRecommendations": "Đề nghị Sở Nông nghiệp và Môi trường phối hợp chủ đầu tư hướng dẫn chỉnh sửa báo cáo ĐTM trong vòng 10 ngày; Sở Xây dựng thành lập hội đồng thẩm định kiến trúc độc lập.",
      "expediteHistory": [
        {
          "id": "exp-14-1",
          "date": "2026-09-22",
          "action": "Công văn số 195/UBND-VX",
          "signer": "Phó Chủ tịch UBND tỉnh",
          "content": "Đôn đốc giải quyết vướng mắc thủ tục kiến trúc và ĐTM dự án Khu liên hợp thể thao.",
          "feedbackDeadline": "2026-11-05"
        }
      ]
    },
    "unresolvedIssues": "Chậm thẩm định báo cáo ĐTM tại Sở Nông nghiệp và Môi trường; chưa chốt phương án kết cấu giàn mái vòm.",
    "capitalBreakdown": {
      "centralBudget": 1017.5,
      "localBudget": 832.5,
      "odaBudget": 0,
      "socialBudget": 0
    },
    "settlementStage": {
      "settlementProgress": 10,
      "totalContractValue": 1702,
      "totalAcceptedValue": 194.3,
      "totalSettledValue": 0,
      "settlementStatus": "CHUA_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-14-1",
          "contractNo": "HĐ-XL-01/DA-DD-04",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Tổng công ty Xây dựng số 1 (CC1)",
          "contractValue": 1202.5,
          "acceptedValue": 180.4,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-14-2",
          "contractNo": "HĐ-TB-02/DA-DD-04",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 407,
          "acceptedValue": 0,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-14-3",
          "contractNo": "HĐ-TV-03/DA-DD-04",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 92.5,
          "acceptedValue": 13.9,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Dự án được triển khai cơ bản bám sát kế hoạch tiến độ; công tác phối hợp giữa Chủ đầu tư và chính quyền địa phương diễn ra đồng bộ, hiệu quả.",
      "strengths": "Mặt bằng sạch bàn giao đúng mốc thời gian cam kết; nhà thầu tập trung tối đa nhân lực, máy móc thi công 3 ca liên tục, đảm bảo an toàn lao động và chất lượng công trình.",
      "drawbacks": "Thời tiết mưa bão cục bộ làm ảnh hưởng một phần đến công tác đào đắp nền, cần tiếp tục đẩy nhanh giải ngân vốn.",
      "direction": "Tiếp tục duy trì nhịp độ thi công; thực hiện nghiệm thu cuốn chiếu từng hạng mục để đẩy nhanh tỷ lệ giải ngân vốn năm 2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-15",
    "code": "DA-GT-09",
    "name": "Dự án xây dựng cầu Hải Hưng vượt sông Chanh nối Xã Ân Thi với Hải Dương",
    "sector": "GIAO_THONG",
    "capitalSource": "NSNN",
    "investor": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
    "managingDept": "Sở Xây dựng",
    "district": "Xã Ân Thi",
    "totalInvestment": 1250,
    "disbursedAmount": 780,
    "progress": 66,
    "status": "DANG_TRIEN_KHAI",
    "currentStage": "THI_CONG_XAY_DUNG",
    "startDate": "2024-03-01",
    "finishDate": "2026-12-31",
    "landArea": 22,
    "landClearanceProgress": 95,
    "landClearanceArea": "20.9 ha / 22 ha",
    "landClearanceNote": "Mặt bằng thông suốt.",
    "bottlenecks": [],
    "milestones": [
      {
        "name": "Khởi công",
        "date": "2024-03-01",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Quyết định số 562/QĐ-UBND"
    ],
    "coordinates": [
      20.82,
      106.18
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "562/QĐ-UBND",
      "policyDecisionDate": "2023-10-18",
      "currentStep": "Thi công cọc khoan nhồi trụ T3 và T4 giữa lòng sông",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 22,
      "surveyedArea": 22,
      "surveyedPercent": 100,
      "handedOverArea": 20.9,
      "handedOverPercent": 95,
      "totalPlots": 280,
      "surveyedPlots": 280,
      "handedOverPlots": 266,
      "compensationPlan": {
        "totalCompensationAmount": 110,
        "paidAmount": 105,
        "paidPercent": 95.4,
        "totalHouseholds": 130,
        "paidHouseholds": 125,
        "unresolvedHouseholds": 5,
        "resettlementArrangement": "Hoàn tất."
      },
      "clearanceStatus": "HOAN_THANH",
      "clearanceNotes": "Bàn giao cơ bản.",
      "landTypes": {
        "agriculturalLand": 15.8,
        "residentialLand": 4,
        "publicLand": 2.2
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "22/22 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "22/22 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "124/130 hộ (20.9 ha)",
          "percent": 95,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 105 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 66,
      "constructionPlanNotes": "Đang đổ bê tông bệ trụ tháp dây văng.",
      "items": [
        {
          "id": "c15-1",
          "name": "Thi công mố trụ cầu chính",
          "contractor": "Công ty CP Cầu 12",
          "plannedProgress": 65,
          "actualProgress": 66,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 1250,
          "disbursedCapital": 825,
          "disbursementRate": 66
        }
      ],
      "constructionStatus": "DUNG_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Đúng tiến độ",
      "bottleneckLocation": "Thông suốt",
      "leadDepartment": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
      "cooperatingDepartments": [
        "UBND Xã Ân Thi",
        "Sở Xây dựng"
      ],
      "detailedDifficulties": "Thi công đúng tiến độ.",
      "proposalsAndRecommendations": "Duy trì mũi thi công liên tục.",
      "expediteHistory": []
    },
    "unresolvedIssues": "Đúng tiến độ thi công",
    "capitalBreakdown": {
      "centralBudget": 687.5,
      "localBudget": 562.5,
      "odaBudget": 0,
      "socialBudget": 0
    },
    "settlementStage": {
      "settlementProgress": 53,
      "totalContractValue": 1150,
      "totalAcceptedValue": 735.7,
      "totalSettledValue": 0,
      "settlementStatus": "DANG_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-15-1",
          "contractNo": "HĐ-XL-01/DA-GT-09",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Công ty CP Cầu 12",
          "contractValue": 812.5,
          "acceptedValue": 536.3,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-15-2",
          "contractNo": "HĐ-TB-02/DA-GT-09",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 275,
          "acceptedValue": 158.1,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-15-3",
          "contractNo": "HĐ-TV-03/DA-GT-09",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 62.5,
          "acceptedValue": 41.3,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Dự án được triển khai cơ bản bám sát kế hoạch tiến độ; công tác phối hợp giữa Chủ đầu tư và chính quyền địa phương diễn ra đồng bộ, hiệu quả.",
      "strengths": "Mặt bằng sạch bàn giao đúng mốc thời gian cam kết; nhà thầu tập trung tối đa nhân lực, máy móc thi công 3 ca liên tục, đảm bảo an toàn lao động và chất lượng công trình.",
      "drawbacks": "Thời tiết mưa bão cục bộ làm ảnh hưởng một phần đến công tác đào đắp nền, cần tiếp tục đẩy nhanh giải ngân vốn.",
      "direction": "Tiếp tục duy trì nhịp độ thi công; thực hiện nghiệm thu cuốn chiếu từng hạng mục để đẩy nhanh tỷ lệ giải ngân vốn năm 2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-16",
    "code": "DA-NN-03",
    "name": "Dự án xử lý sạt lở đê tả sông Luộc cấp bách (đoạn qua Xã Tiên Lữ và Xã Hưng Hà)",
    "sector": "NONG_NGHIEP",
    "capitalSource": "NSNN",
    "investor": "Sở Nông nghiệp và Môi trường",
    "managingDept": "Sở Nông nghiệp và Môi trường",
    "district": "Xã Tiên Lữ, Xã Hưng Hà",
    "totalInvestment": 420,
    "disbursedAmount": 260,
    "progress": 62,
    "status": "DANG_TRIEN_KHAI",
    "currentStage": "THI_CONG_XAY_DUNG",
    "startDate": "2024-06-15",
    "finishDate": "2026-06-30",
    "landArea": 15,
    "landClearanceProgress": 100,
    "landClearanceArea": "15 ha / 15 ha",
    "landClearanceNote": "100% mặt bằng đê điều sạch.",
    "bottlenecks": [],
    "milestones": [
      {
        "name": "Khởi công",
        "date": "2024-06-15",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Lệnh khẩn cấp số 03/LKC-UBND"
    ],
    "coordinates": [
      20.62,
      106.15
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "03/LKC-UBND",
      "policyDecisionDate": "2024-05-10",
      "currentStep": "Thả đá rối hộ chân đê và lát tấm bê tông khung mái",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 15,
      "surveyedArea": 15,
      "surveyedPercent": 100,
      "handedOverArea": 15,
      "handedOverPercent": 100,
      "totalPlots": 180,
      "surveyedPlots": 180,
      "handedOverPlots": 180,
      "compensationPlan": {
        "totalCompensationAmount": 38,
        "paidAmount": 38,
        "paidPercent": 100,
        "totalHouseholds": 90,
        "paidHouseholds": 90,
        "unresolvedHouseholds": 0,
        "resettlementArrangement": "Không có tái định cư."
      },
      "clearanceStatus": "HOAN_THANH",
      "clearanceNotes": "Hoàn tất.",
      "landTypes": {
        "agriculturalLand": 10.8,
        "residentialLand": 2.7,
        "publicLand": 1.5
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "15/15 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "15/15 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "90/90 hộ (15 ha)",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã chi trả 38 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 62,
      "constructionPlanNotes": "Đang đóng cọc cừ tràm và thả đá hộc hộ chân.",
      "items": [
        {
          "id": "c16-1",
          "name": "Kè hộ chân đê tả sông Luộc",
          "contractor": "Công ty CP Thủy lợi 1",
          "plannedProgress": 60,
          "actualProgress": 62,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 420,
          "disbursedCapital": 260.4,
          "disbursementRate": 62
        }
      ],
      "constructionStatus": "DUNG_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Đúng tiến độ",
      "bottleneckLocation": "Đúng tiến độ",
      "leadDepartment": "Sở Nông nghiệp và Môi trường",
      "cooperatingDepartments": [
        "UBND Xã Tiên Lữ",
        "UBND Xã Hưng Hà"
      ],
      "detailedDifficulties": "Công trình xử lý cấp bách chạy đua trước mùa lũ đạt kế hoạch.",
      "proposalsAndRecommendations": "Đảm bảo chất lượng vật liệu đá rọ hàn.",
      "expediteHistory": []
    },
    "unresolvedIssues": "Đúng tiến độ kè đê cấp bách",
    "capitalBreakdown": {
      "centralBudget": 231,
      "localBudget": 189,
      "odaBudget": 0,
      "socialBudget": 0
    },
    "settlementStage": {
      "settlementProgress": 50,
      "totalContractValue": 386.4,
      "totalAcceptedValue": 230.8,
      "totalSettledValue": 0,
      "settlementStatus": "DANG_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-16-1",
          "contractNo": "HĐ-XL-01/DA-NN-03",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Công ty CP Thủy lợi 1",
          "contractValue": 273,
          "acceptedValue": 169.3,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-16-2",
          "contractNo": "HĐ-TB-02/DA-NN-03",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 92.4,
          "acceptedValue": 48.5,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-16-3",
          "contractNo": "HĐ-TV-03/DA-NN-03",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 21,
          "acceptedValue": 13,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Dự án được triển khai cơ bản bám sát kế hoạch tiến độ; công tác phối hợp giữa Chủ đầu tư và chính quyền địa phương diễn ra đồng bộ, hiệu quả.",
      "strengths": "Mặt bằng sạch bàn giao đúng mốc thời gian cam kết; nhà thầu tập trung tối đa nhân lực, máy móc thi công 3 ca liên tục, đảm bảo an toàn lao động và chất lượng công trình.",
      "drawbacks": "Thời tiết mưa bão cục bộ làm ảnh hưởng một phần đến công tác đào đắp nền, cần tiếp tục đẩy nhanh giải ngân vốn.",
      "direction": "Tiếp tục duy trì nhịp độ thi công; thực hiện nghiệm thu cuốn chiếu từng hạng mục để đẩy nhanh tỷ lệ giải ngân vốn năm 2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-17",
    "code": "DA-AN-01",
    "name": "Dự án đầu tư xây dựng cơ sở đào tạo Học viện Cảnh sát nhân dân (Bộ Công an)",
    "sector": "XAY_DUNG_DAN_DUNG",
    "capitalSource": "NSNN",
    "capitalBreakdown": {
      "centralBudget": 3200,
      "localBudget": 300,
      "odaBudget": 0,
      "socialBudget": 0
    },
    "investor": "Cục Quản lý xây dựng và Doanh trại - Bộ Công an",
    "managingDept": "Sở Xây dựng",
    "district": "Xã Lạc Đạo, Xã Nghĩa Trụ",
    "totalInvestment": 3500,
    "disbursedAmount": 1450,
    "progress": 42,
    "status": "DANG_TRIEN_KHAI",
    "currentStage": "THI_CONG_XAY_DUNG",
    "startDate": "2024-01-20",
    "finishDate": "2028-12-31",
    "landArea": 65,
    "landClearanceProgress": 88,
    "landClearanceArea": "57.2 ha / 65 ha",
    "landClearanceNote": "Đã bàn giao 88% mặt bằng sạch; còn vướng 32 hộ đất nông nghiệp và 2 trang trại chăn nuôi tại Xã Lạc Đạo.",
    "bottlenecks": [
      "Xác định nguồn gốc đất trang trại chăn nuôi chuyển đổi tại Xã Lạc Đạo"
    ],
    "unresolvedIssues": "Đang tập trung giải phóng mặt bằng phân khu thao trường bắn và trung tâm huấn luyện đặc nhiệm.",
    "milestones": [
      {
        "name": "Phê duyệt quy hoạch 1/500",
        "date": "2023-09-15",
        "status": "HOAN_THANH"
      },
      {
        "name": "Bàn giao mặt bằng đợt 1",
        "date": "2024-01-20",
        "status": "HOAN_THANH"
      },
      {
        "name": "Khởi công giảng đường trung tâm",
        "date": "2024-08-10",
        "status": "HOAN_THANH"
      },
      {
        "name": "Hoàn thành toàn bộ cơ sở đào tạo",
        "date": "2028-12-31",
        "status": "CHUA_DEN"
      }
    ],
    "legalDocs": [
      "Quyết định số 2855/QĐ-BCA",
      "Văn bản số 688/UBND-KT tỉnh Hưng Yên"
    ],
    "coordinates": [
      20.965,
      106.012
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "2855/QĐ-BCA",
      "policyDecisionDate": "2023-05-18",
      "currentStep": "Đang thi công cọc khoan nhồi giảng đường trung tâm và bồi thường GPMB diện tích thao trường",
      "procedureStatus": "HOAN_THANH",
      "procedureNotes": "Công trình an ninh quốc phòng trọng điểm quốc gia, thẩm duyệt PCCC và an toàn bảo mật cấp 1."
    },
    "landClearanceStage": {
      "totalArea": 65,
      "surveyedArea": 65,
      "surveyedPercent": 100,
      "handedOverArea": 57.2,
      "handedOverPercent": 88,
      "totalPlots": 680,
      "surveyedPlots": 680,
      "handedOverPlots": 598,
      "landTypes": {
        "agriculturalLand": 52,
        "residentialLand": 5.5,
        "publicLand": 7.5
      },
      "compensationPlan": {
        "totalCompensationAmount": 320,
        "paidAmount": 281.6,
        "paidPercent": 88,
        "totalHouseholds": 240,
        "paidHouseholds": 208,
        "unresolvedHouseholds": 32,
        "resettlementArrangement": "Khu tái định cư Xã Lạc Đạo đang thi công đường nội bộ; đã bố trí 18 suất đất tái định cư."
      },
      "clearanceStatus": "DANG_THUC_HIEN",
      "clearanceNotes": "Vướng mắc 2 trang trại chăn nuôi kiến nghị hỗ trợ tài sản trên đất chuyển đổi theo NĐ 88/2024/NĐ-CP.",
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "65/65 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "65/65 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "211/240 hộ (57.2 ha)",
          "percent": 88,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 281.6 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 42,
      "constructionPlanNotes": "Đang thi công móng giảng đường 7 tầng, ký túc xá học viên 1.500 chỗ và tường rào bảo vệ doanh trại.",
      "constructionStatus": "DUNG_TIEN_DO",
      "items": [
        {
          "id": "c17-1",
          "name": "Gói thầu BCA-01: Thi công Khối giảng đường lý thuyết và Thư viện nghiệp vụ 7 tầng",
          "contractor": "Tổng công ty Xây dựng Lũng Lô (Bộ Quốc phòng)",
          "plannedProgress": 50,
          "actualProgress": 50,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 1200,
          "disbursedCapital": 600,
          "disbursementRate": 50,
          "note": "Đang thi công kết cấu phần thân tầng 4."
        },
        {
          "id": "c17-2",
          "name": "Gói thầu BCA-02: Thi công Khối Ký túc xá học viên, nhà ăn tập thể và trạm y tế",
          "contractor": "Tổng công ty 789 - Binh đoàn 11",
          "plannedProgress": 45,
          "actualProgress": 45,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 950,
          "disbursedCapital": 427.5,
          "disbursementRate": 45,
          "note": "Đang đổ sàn tầng 3 khối ký túc xá."
        },
        {
          "id": "c17-3",
          "name": "Gói thầu BCA-03: Thao trường huấn luyện võ thuật, bắn súng và đường chạy nghiệp vụ",
          "contractor": "Công ty Cổ phần Đầu tư Xây dựng An Ninh",
          "plannedProgress": 30,
          "actualProgress": 25,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 850,
          "disbursedCapital": 212.5,
          "disbursementRate": 25,
          "note": "Đang san nền phân khu thao trường sau khi nhận mặt bằng sạch."
        }
      ]
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Đúng tiến độ",
      "bottleneckLocation": "Xã Lạc Đạo",
      "leadDepartment": "Sở Xây dựng",
      "cooperatingDepartments": [
        "Sở Nông nghiệp và Môi trường",
        "Sở Tài chính",
        "UBND Xã Lạc Đạo"
      ],
      "detailedDifficulties": "Một số hộ dân kiến nghị bổ sung đơn giá bồi thường tài sản chuồng trại trên đất nông nghiệp.",
      "proposalsAndRecommendations": "Đề nghị UBND Xã Lạc Đạo áp dụng linh hoạt chính sách hỗ trợ chuyển đổi nghề nghiệp và bàn giao 100% mặt bằng trong tháng 11/2026.",
      "expediteHistory": []
    },
    "evaluation": {
      "generalAssessment": "Dự án cơ sở đào tạo quy mô hiện đại của lực lượng Công an nhân dân trên địa bàn tỉnh Hưng Yên. Bộ Công an bố trí đủ vốn NSTW, tiến độ công trường đáp ứng yêu cầu.",
      "strengths": "Nhà thầu quân đội tổ chức thi công kỷ luật, bảo đảm bí mật an ninh công trình và tiến độ thi công liên tục.",
      "drawbacks": "Diện tích thao trường còn 7.8 ha chưa giải tỏa xong dứt điểm.",
      "direction": "UBND tỉnh chỉ đạo các cơ quan phối hợp bàn giao dứt điểm mặt bằng phân khu thao trường trước ngày 30/11/2026.",
      "evaluatedBy": "Lãnh đạo UBND tỉnh & Cục QLXD Doanh trại - Bộ Công an",
      "evaluationDate": "14/10/2026"
    },
    "settlementStage": {
      "settlementProgress": 34,
      "totalContractValue": 3220,
      "totalAcceptedValue": 1240.8,
      "totalSettledValue": 0,
      "settlementStatus": "DANG_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-17-1",
          "contractNo": "HĐ-XL-01/DA-AN-01",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Tổng công ty Xây dựng Lũng Lô (Bộ Quốc phòng)",
          "contractValue": 2275,
          "acceptedValue": 955.5,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-17-2",
          "contractNo": "HĐ-TB-02/DA-AN-01",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 770,
          "acceptedValue": 211.8,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-17-3",
          "contractNo": "HĐ-TV-03/DA-AN-01",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 175,
          "acceptedValue": 73.5,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    }
  },
  {
    "id": "proj-18",
    "code": "DA-GT-10",
    "name": "Dự án xây dựng cầu vượt sông Tranh kết nối Xã Phù Cừ với tỉnh Hải Dương",
    "sector": "GIAO_THONG",
    "capitalSource": "NSNN",
    "investor": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
    "managingDept": "Sở Xây dựng",
    "district": "Xã Phù Cừ",
    "totalInvestment": 950,
    "disbursedAmount": 410,
    "progress": 43,
    "status": "CHAM_TIEN_DO",
    "currentStage": "GIAI_PHONG_MAT_BANG",
    "startDate": "2024-04-10",
    "finishDate": "2027-02-28",
    "landArea": 19,
    "landClearanceProgress": 60,
    "landClearanceArea": "11.4 ha / 19 ha",
    "landClearanceNote": "Vướng 18 hộ dân có đầm nuôi thủy sản chưa thống nhất đơn giá hỗ trợ tài sản trên đất.",
    "bottlenecks": [
      "Xác định đơn giá bồi thường đầm nuôi rươi và ao cá tại Xã Phù Cừ"
    ],
    "milestones": [
      {
        "name": "Khởi công",
        "date": "2024-04-10",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Quyết định số 390/QĐ-UBND"
    ],
    "coordinates": [
      20.73,
      106.25
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "390/QĐ-UBND",
      "policyDecisionDate": "2023-11-10",
      "currentStep": "Kiểm kê bổ sung tài sản cây cối thủy sản và điều chỉnh phương án bồi thường",
      "procedureStatus": "DANG_THUC_HIEN"
    },
    "landClearanceStage": {
      "totalArea": 19,
      "surveyedArea": 19,
      "surveyedPercent": 100,
      "handedOverArea": 11.4,
      "handedOverPercent": 60,
      "totalPlots": 210,
      "surveyedPlots": 210,
      "handedOverPlots": 126,
      "compensationPlan": {
        "totalCompensationAmount": 115,
        "paidAmount": 68,
        "paidPercent": 59.1,
        "totalHouseholds": 95,
        "paidHouseholds": 77,
        "unresolvedHouseholds": 18,
        "resettlementArrangement": "Không có tái định cư nhà ở."
      },
      "clearanceStatus": "CHAM_TIEN_DO",
      "clearanceNotes": "18 hộ nuôi rươi chưa đồng ý đơn giá bồi thường của tỉnh.",
      "landTypes": {
        "agriculturalLand": 13.7,
        "residentialLand": 3.4,
        "publicLand": 1.9
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "19/19 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "13.3/19 ha",
          "percent": 70,
          "status": "VUONG_MAC",
          "note": "Vướng mắc một số thửa đất chưa đồng thuận đơn giá đất ở."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "57/95 hộ (11.4 ha)",
          "percent": 60,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 68 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Đã bảo vệ thi công 3/5 vị trí",
          "percent": 60,
          "status": "DANG_THUC_HIEN",
          "note": "Đang hoàn thiện hồ sơ cưỡng chế thu hồi đất theo đúng quy định pháp luật."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 38,
      "constructionPlanNotes": "Thi công trụ cầu giữa sông, chờ mặt bằng đường dẫn đầu cầu.",
      "items": [],
      "constructionStatus": "DUNG_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": true,
      "riskLevel": "CHAM_TIEN_DO",
      "delayedStage": "GIAI_PHONG_MAT_BANG",
      "delayedStageLabel": "Bồi thường đầm nuôi thủy sản",
      "bottleneckLocation": "Khu vực 18 đầm rươi ven đê tại Xã Phù Cừ",
      "leadDepartment": "UBND Xã Phù Cừ",
      "cooperatingDepartments": [
        "Sở Nông nghiệp và Môi trường",
        "Sở Tài chính",
        "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh"
      ],
      "detailedDifficulties": "18 hộ dân nuôi rươi và thủy sản tại Xã Phù Cừ kiến nghị đơn giá bồi thường hỗ trợ con giống thủy sản đặc sản chưa sát thực tế thị trường; biên bản kiểm kê tài sản phải đo đạc lại nhiều lần.",
      "proposalsAndRecommendations": "Đề nghị Sở Nông nghiệp và Môi trường phối hợp Sở Tài chính tham mưu UBND tỉnh ban hành đơn giá hỗ trợ đặc thù cho vùng nuôi rươi; yêu cầu UBND Xã Phù Cừ dứt điểm trong tháng 11/2026.",
      "expediteHistory": [
        {
          "id": "exp-18-1",
          "date": "2026-09-12",
          "action": "Công văn số 289/UBND-KT",
          "signer": "Phó Chủ tịch UBND tỉnh",
          "content": "Tháo gỡ vướng mắc đền bù nuôi trồng thủy sản tại Xã Phù Cừ.",
          "feedbackDeadline": "2026-11-20"
        }
      ]
    },
    "unresolvedIssues": "Vướng 18 hộ nuôi rươi tại Xã Phù Cừ chưa nhận tiền đền bù; chậm bàn giao đường dẫn đầu cầu.",
    "capitalBreakdown": {
      "centralBudget": 522.5,
      "localBudget": 427.5,
      "odaBudget": 0,
      "socialBudget": 0
    },
    "settlementStage": {
      "settlementProgress": 10,
      "totalContractValue": 874,
      "totalAcceptedValue": 346,
      "totalSettledValue": 0,
      "settlementStatus": "CHUA_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-18-1",
          "contractNo": "HĐ-XL-01/DA-GT-10",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Tổng công ty Xây dựng số 1 (CC1)",
          "contractValue": 617.5,
          "acceptedValue": 265.5,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-18-2",
          "contractNo": "HĐ-TB-02/DA-GT-10",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 209,
          "acceptedValue": 60.1,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-18-3",
          "contractNo": "HĐ-TV-03/DA-GT-10",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 47.5,
          "acceptedValue": 20.4,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Tiến độ thực hiện dự án bị chậm so với kế hoạch ban đầu do vướng mắc kéo dài trong công tác GPMB và hoàn thiện thủ tục. Cần sự vào cuộc quyết liệt của các cấp ngành.",
      "strengths": "Chủ đầu tư đã chủ động huy động nguồn vốn; đã hoàn thành phê duyệt thiết kế bản vẽ thi công và các thủ tục pháp lý cơ bản.",
      "drawbacks": "18 hộ dân nuôi rươi và thủy sản tại Xã Phù Cừ kiến nghị đơn giá bồi thường hỗ trợ con giống thủy sản đặc sản chưa sát thực tế thị trường; biên bản kiểm kê tài sản phải đo đạc lại nhiều lần.",
      "direction": "Đề nghị Sở Nông nghiệp và Môi trường phối hợp Sở Tài chính tham mưu UBND tỉnh ban hành đơn giá hỗ trợ đặc thù cho vùng nuôi rươi; yêu cầu UBND Xã Phù Cừ dứt điểm trong tháng 11/2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-19",
    "code": "DA-GD-02",
    "name": "Dự án xây dựng Trường THPT Nghĩa Trụ đạt chuẩn quốc gia mức độ 2",
    "sector": "XAY_DUNG_DAN_DUNG",
    "capitalSource": "NSNN",
    "capitalBreakdown": {
      "centralBudget": 0,
      "localBudget": 285,
      "odaBudget": 0,
      "socialBudget": 0
    },
    "investor": "Ban Quản lý dự án ĐTXD các công trình dân dụng và công nghiệp tỉnh",
    "managingDept": "Sở Giáo dục và Đào tạo",
    "district": "Xã Nghĩa Trụ",
    "totalInvestment": 285,
    "disbursedAmount": 195,
    "progress": 68,
    "status": "DANG_TRIEN_KHAI",
    "currentStage": "THI_CONG_XAY_DUNG",
    "startDate": "2024-02-15",
    "finishDate": "2027-04-30",
    "landArea": 6.8,
    "landClearanceProgress": 100,
    "landClearanceArea": "6.8 ha / 6.8 ha",
    "landClearanceNote": "Đã hoàn thành 100% GPMB từ tháng 04/2024.",
    "bottlenecks": [],
    "unresolvedIssues": "Đang thi công phần hoàn thiện khối nhà 30 phòng học và hạ tầng sân chơi bãi tập.",
    "milestones": [
      {
        "name": "Khởi công xây dựng",
        "date": "2024-02-15",
        "status": "HOAN_THANH"
      },
      {
        "name": "Cất nóc các khối nhà học",
        "date": "2025-06-30",
        "status": "HOAN_THANH"
      },
      {
        "name": "Thi công hoàn thiện và thiết bị",
        "date": "2026-12-30",
        "status": "DANG_LAM"
      },
      {
        "name": "Khánh thành đưa vào sử dụng",
        "date": "2027-04-30",
        "status": "CHUA_DEN"
      }
    ],
    "legalDocs": [
      "Quyết định số 450/QĐ-UBND tỉnh Hưng Yên"
    ],
    "coordinates": [
      20.938,
      105.972
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "450/QĐ-UBND",
      "policyDecisionDate": "2023-08-20",
      "currentStep": "Đang thi công xây lắp và lắp đặt thiết bị phòng học tiêu chuẩn",
      "procedureStatus": "HOAN_THANH",
      "procedureNotes": "Thủ tục phê duyệt dự án và chỉ định thầu tư vấn giám sát thực hiện đúng thẩm quyền."
    },
    "landClearanceStage": {
      "totalArea": 6.8,
      "surveyedArea": 6.8,
      "surveyedPercent": 100,
      "handedOverArea": 6.8,
      "handedOverPercent": 100,
      "totalPlots": 85,
      "surveyedPlots": 85,
      "handedOverPlots": 85,
      "landTypes": {
        "agriculturalLand": 5.5,
        "residentialLand": 0.8,
        "publicLand": 0.5
      },
      "compensationPlan": {
        "totalCompensationAmount": 38,
        "paidAmount": 38,
        "paidPercent": 100,
        "totalHouseholds": 56,
        "paidHouseholds": 56,
        "unresolvedHouseholds": 0,
        "resettlementArrangement": "Toàn bộ là đất nông nghiệp và công điền, không phải bố trí tái định cư."
      },
      "clearanceStatus": "HOAN_THANH",
      "clearanceNotes": "Nhân dân Xã Nghĩa Trụ rất đồng thuận vì đáp ứng nhu cầu con em địa bàn phát triển nhanh.",
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "6.8/6.8 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "6.8/6.8 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "56/56 hộ (6.8 ha)",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã chi trả 38 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 68,
      "constructionPlanNotes": "Đang hoàn thiện sơn bả, lắp đặt cửa sổ nhôm kính và hệ thống chiếu sáng học đường chống cận thị.",
      "constructionStatus": "DUNG_TIEN_DO",
      "items": [
        {
          "id": "c19-1",
          "name": "Gói thầu XL-01: Khối nhà lớp học 4 tầng (30 phòng học tiêu chuẩn)",
          "contractor": "Công ty Cổ phần Xây dựng Đô thị Hưng Yên",
          "plannedProgress": 75,
          "actualProgress": 75,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 160,
          "disbursedCapital": 120,
          "disbursementRate": 75,
          "note": "Đã xong phần thô, đang ốp lát nền gạch ceramic."
        },
        {
          "id": "c19-2",
          "name": "Gói thầu XL-02: Khối nhà hiệu bộ, hội trường và nhà tập thể thao đa năng",
          "contractor": "Công ty TNHH Đầu tư Xây dựng Nghĩa Trụ",
          "plannedProgress": 60,
          "actualProgress": 60,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 85,
          "disbursedCapital": 51,
          "disbursementRate": 60,
          "note": "Đang lắp dựng khung thép mái nhà thi đấu đa năng."
        },
        {
          "id": "c19-3",
          "name": "Gói thầu TB-03: Bàn ghế học sinh, thiết bị âm thanh ánh sáng và mạng LAN",
          "contractor": "Công ty Cổ phần Thiết bị Công nghệ Hưng Yên",
          "plannedProgress": 50,
          "actualProgress": 40,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 40,
          "disbursedCapital": 24,
          "disbursementRate": 60,
          "note": "Đang tập kết tại kho của nhà trường."
        }
      ]
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Đúng tiến độ",
      "bottleneckLocation": "Công trường thi công bình thường",
      "leadDepartment": "Ban Quản lý dự án ĐTXD các công trình dân dụng và công nghiệp tỉnh",
      "cooperatingDepartments": [
        "Sở Giáo dục và Đào tạo",
        "UBND Xã Nghĩa Trụ"
      ],
      "detailedDifficulties": "Công tác thi công thuận lợi, giải ngân nguồn vốn ngân sách địa phương kịp thời.",
      "proposalsAndRecommendations": "Đẩy nhanh hoàn thiện sân bóng đá cỏ nhân tạo và đường chạy điền kinh.",
      "expediteHistory": []
    },
    "evaluation": {
      "generalAssessment": "Dự án phục vụ trực tiếp cộng đồng dân cư khu vực Xã Nghĩa Trụ và vùng phụ cận khu đô thị mới. Tiến độ đạt 68%, giải ngân đều đặn.",
      "strengths": "Chính quyền địa phương và nhân dân rất ủng hộ; nhà thầu thi công tuân thủ nghiêm ngặt hồ sơ thiết kế.",
      "drawbacks": "Cần chú ý hệ thống thoát nước mưa kết nối vào cống liên xã trong mùa mưa bão.",
      "direction": "Hoàn thành toàn bộ công trình trước ngày 30/04/2027 để kịp đón học sinh khóa đầu tiên.",
      "evaluatedBy": "UBND Xã Nghĩa Trụ & Ban QLDA Dân dụng tỉnh",
      "evaluationDate": "12/10/2026"
    },
    "settlementStage": {
      "settlementProgress": 54,
      "totalContractValue": 262.2,
      "totalAcceptedValue": 173.3,
      "totalSettledValue": 0,
      "settlementStatus": "DANG_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-19-1",
          "contractNo": "HĐ-XL-01/DA-GD-02",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Công ty Cổ phần Xây dựng Đô thị Hưng Yên",
          "contractValue": 185.3,
          "acceptedValue": 126,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-19-2",
          "contractNo": "HĐ-TB-02/DA-GD-02",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 62.7,
          "acceptedValue": 37.6,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-19-3",
          "contractNo": "HĐ-TV-03/DA-GD-02",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 14.3,
          "acceptedValue": 9.7,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    }
  },
  {
    "id": "proj-20",
    "code": "DA-GT-11",
    "name": "Dự án kiên cố hóa đường gom hai bên đường cao tốc Hà Nội - Hải Phòng qua Xã Hoàn Long",
    "sector": "GIAO_THONG",
    "capitalSource": "NSNN",
    "investor": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
    "managingDept": "Sở Xây dựng",
    "district": "Xã Hoàn Long",
    "totalInvestment": 560,
    "disbursedAmount": 560,
    "progress": 100,
    "status": "HOAN_THANH",
    "currentStage": "HOAN_THANH",
    "startDate": "2023-08-01",
    "finishDate": "2025-10-15",
    "landArea": 16,
    "landClearanceProgress": 100,
    "landClearanceArea": "16 ha / 16 ha",
    "landClearanceNote": "100% hoàn thành bàn giao.",
    "bottlenecks": [],
    "milestones": [
      {
        "name": "Hoàn thành nghiệm thu",
        "date": "2025-10-15",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Quyết định số 688/QĐ-UBND"
    ],
    "coordinates": [
      20.93,
      105.99
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "688/QĐ-UBND",
      "policyDecisionDate": "2023-01-20",
      "currentStep": "Đã hoàn thành quyết toán và bàn giao cho Sở Xây dựng quản lý khai thác",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 16,
      "surveyedArea": 16,
      "surveyedPercent": 100,
      "handedOverArea": 16,
      "handedOverPercent": 100,
      "totalPlots": 190,
      "surveyedPlots": 190,
      "handedOverPlots": 190,
      "compensationPlan": {
        "totalCompensationAmount": 85,
        "paidAmount": 85,
        "paidPercent": 100,
        "totalHouseholds": 110,
        "paidHouseholds": 110,
        "unresolvedHouseholds": 0,
        "resettlementArrangement": "Hoàn tất."
      },
      "clearanceStatus": "HOAN_THANH",
      "clearanceNotes": "Hoàn tất.",
      "landTypes": {
        "agriculturalLand": 11.5,
        "residentialLand": 2.9,
        "publicLand": 1.6
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "16/16 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "16/16 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "110/110 hộ (16 ha)",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã chi trả 85 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 100,
      "constructionPlanNotes": "Đã nghiệm thu đưa vào lưu thông an toàn.",
      "items": [
        {
          "id": "c20-1",
          "name": "Đường gom bê tông nhựa",
          "contractor": "Công ty XD Hồng Hà",
          "plannedProgress": 100,
          "actualProgress": 100,
          "status": "HOAN_THANH",
          "allocatedCapital": 560,
          "disbursedCapital": 560,
          "disbursementRate": 100
        }
      ],
      "constructionStatus": "HOAN_THANH"
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Hoàn thành",
      "bottleneckLocation": "Đã vận hành",
      "leadDepartment": "Ban Quản lý dự án ĐTXD các công trình giao thông tỉnh",
      "cooperatingDepartments": [
        "UBND Xã Hoàn Long",
        "Sở Xây dựng"
      ],
      "detailedDifficulties": "Công trình hoàn thành phục vụ giao thông thuận tiện.",
      "proposalsAndRecommendations": "Lắp đặt bổ sung biển báo giảm tốc tại các lối ra dân sinh.",
      "expediteHistory": []
    },
    "unresolvedIssues": "Đã hoàn thành bàn giao đưa vào vận hành",
    "capitalBreakdown": {
      "centralBudget": 308,
      "localBudget": 252,
      "odaBudget": 0,
      "socialBudget": 0
    },
    "settlementStage": {
      "settlementProgress": 100,
      "totalContractValue": 515.2,
      "totalAcceptedValue": 515.2,
      "totalSettledValue": 515.2,
      "settlementStatus": "HOAN_THANH",
      "items": [
        {
          "id": "cnt-proj-20-1",
          "contractNo": "HĐ-XL-01/DA-GT-11",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Công ty XD Hồng Hà",
          "contractValue": 364,
          "acceptedValue": 364,
          "settledValue": 364,
          "settlementStatus": "DA_QUYET_TOAN",
          "notes": "Đã được Sở Tài chính thẩm tra và phê duyệt quyết toán vốn đầu tư."
        },
        {
          "id": "cnt-proj-20-2",
          "contractNo": "HĐ-TB-02/DA-GT-11",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 123.2,
          "acceptedValue": 123.2,
          "settledValue": 123.2,
          "settlementStatus": "DA_QUYET_TOAN",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-20-3",
          "contractNo": "HĐ-TV-03/DA-GT-11",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 28,
          "acceptedValue": 28,
          "settledValue": 28,
          "settlementStatus": "DA_QUYET_TOAN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Công trình đã hoàn thành, nghiệm thu đưa vào khai thác sử dụng và quyết toán 100% theo quy định."
    },
    "evaluation": {
      "generalAssessment": "Dự án được triển khai cơ bản bám sát kế hoạch tiến độ; công tác phối hợp giữa Chủ đầu tư và chính quyền địa phương diễn ra đồng bộ, hiệu quả.",
      "strengths": "Mặt bằng sạch bàn giao đúng mốc thời gian cam kết; nhà thầu tập trung tối đa nhân lực, máy móc thi công 3 ca liên tục, đảm bảo an toàn lao động và chất lượng công trình.",
      "drawbacks": "Thời tiết mưa bão cục bộ làm ảnh hưởng một phần đến công tác đào đắp nền, cần tiếp tục đẩy nhanh giải ngân vốn.",
      "direction": "Tiếp tục duy trì nhịp độ thi công; thực hiện nghiệm thu cuốn chiếu từng hạng mục để đẩy nhanh tỷ lệ giải ngân vốn năm 2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-21",
    "code": "18.02.13.UB.01",
    "name": "Khu đô thị, thương mại dịch vụ, biệt thự sinh thái Nam Cầu Phủ",
    "sector": "XAY_DUNG_DAN_DUNG",
    "capitalSource": "NGOAI_NSNN",
    "investor": "Công ty Cổ phần tập đoàn T&T",
    "managingDept": "Sở Xây dựng",
    "district": "Phường Phố Hiến, Xã Cẩm Xuyên",
    "totalInvestment": 3687,
    "disbursedAmount": 950,
    "progress": 35,
    "status": "CHAM_TIEN_DO",
    "currentStage": "THU_TUC_DAU_TU",
    "startDate": "2024-05-15",
    "finishDate": "2028-12-31",
    "landArea": 52.8,
    "landClearanceProgress": 42,
    "landClearanceArea": "22.2 ha / 52.8 ha",
    "landClearanceNote": "Đang vướng mắc hồ sơ thủ tục thu hồi đất, bồi thường hỗ trợ tái định cư.",
    "bottlenecks": [
      "Thủ tục Đất đai, GPMB, mặt bằng: Hoàn thành hồ sơ, thủ tục thu hồi đất, bồi thường, hỗ trợ, tái định cư/GPMB (nếu Nhà nước thu hồi đất)",
      "Đã hết hạn mốc công việc ngày 05/10/2026 chưa hoàn tất",
      "Thẩm định Báo cáo nghiên cứu khả thi hạng mục công trình trên đất tại Sở Xây dựng"
    ],
    "milestones": [
      {
        "name": "Chấp thuận chủ trương đầu tư",
        "date": "2024-05-15",
        "status": "HOAN_THANH"
      },
      {
        "name": "Phê duyệt quy hoạch chi tiết 1/500",
        "date": "2025-02-28",
        "status": "HOAN_THANH"
      },
      {
        "name": "Hoàn thành thủ tục thu hồi đất và bồi thường GPMB",
        "date": "2026-10-05",
        "status": "CHAM"
      },
      {
        "name": "Khởi công xây dựng khu biệt thự ven sông",
        "date": "2027-03-30",
        "status": "CHUA_DEN"
      }
    ],
    "legalDocs": [
      "Quyết định số 18/QĐ-UBND tỉnh",
      "Giấy chứng nhận đăng ký đầu tư số 18.02.13.UB.01"
    ],
    "coordinates": [
      20.655,
      106.048
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "18/QĐ-UBND",
      "policyDecisionDate": "2024-05-15",
      "currentStep": "Lập Báo cáo nghiên cứu khả thi hạng mục công trình trên đất",
      "procedureStatus": "VUONG_MAC",
      "procedures": [
        {
          "id": "proc-tt-1",
          "order": 1,
          "name": "Thủ tục 1: Các thủ tục về đầu tư, doanh nghiệp, góp vốn",
          "status": "HOAN_THANH_DUNG_HAN",
          "statusLabel": "Đã hoàn thành đúng hạn",
          "deadline": "31/08/2027",
          "completedDate": "27/07/2026",
          "taskCount": 2,
          "updatedTaskCount": 2,
          "completedTaskCount": 2,
          "leadDept": "Công ty Cổ phần tập đoàn T&T",
          "coDepts": [
            "Sở Tài chính"
          ],
          "directDocsCount": 0,
          "tasks": [
            {
              "id": "tt-t1",
              "name": "Chấp thuận chủ trương đầu tư và nhà đầu tư",
              "deadline": "15/06/2026",
              "completedDate": "10/06/2026",
              "status": "HOAN_THANH",
              "leadDept": "Công ty Cổ phần tập đoàn T&T",
              "coDepts": [
                "Sở Tài chính"
              ]
            },
            {
              "id": "tt-t2",
              "name": "Thủ tục ký quỹ bảo đảm thực hiện dự án",
              "deadline": "31/08/2027",
              "completedDate": "27/07/2026",
              "status": "HOAN_THANH",
              "leadDept": "Công ty Cổ phần tập đoàn T&T",
              "coDepts": [
                "Sở Tài chính"
              ]
            }
          ]
        },
        {
          "id": "proc-tt-2",
          "order": 2,
          "name": "Thủ tục 2: Quy hoạch, khảo sát, chuẩn bị dự án",
          "status": "HOAN_THANH_DUNG_HAN",
          "statusLabel": "Đã hoàn thành đúng hạn",
          "deadline": "15/06/2027",
          "completedDate": "11/07/2026",
          "taskCount": 5,
          "updatedTaskCount": 5,
          "completedTaskCount": 5,
          "leadDept": "Công ty Cổ phần tập đoàn T&T",
          "coDepts": [
            "Sở Xây dựng",
            "Sở Tài chính"
          ],
          "directDocsCount": 0,
          "tasks": [
            {
              "id": "tt-t3",
              "name": "Khảo sát địa hình, địa chất công trình",
              "deadline": "10/04/2026",
              "completedDate": "08/04/2026",
              "status": "HOAN_THANH",
              "leadDept": "Công ty Cổ phần tập đoàn T&T",
              "coDepts": [
                "Sở Xây dựng"
              ]
            },
            {
              "id": "tt-t4",
              "name": "Lập đồ án quy hoạch chi tiết xây dựng tỷ lệ 1/500",
              "deadline": "25/05/2026",
              "completedDate": "20/05/2026",
              "status": "HOAN_THANH",
              "leadDept": "Công ty Cổ phần tập đoàn T&T",
              "coDepts": [
                "Sở Xây dựng"
              ]
            },
            {
              "id": "tt-t5",
              "name": "Lấy ý kiến cộng đồng dân cư nơi thực hiện dự án",
              "deadline": "15/06/2026",
              "completedDate": "12/06/2026",
              "status": "HOAN_THANH",
              "leadDept": "Công ty Cổ phần tập đoàn T&T",
              "coDepts": [
                "UBND Phường Phố Hiến"
              ]
            },
            {
              "id": "tt-t6",
              "name": "Lập Báo cáo nghiên cứu khả thi hạng mục công trình trên đất",
              "deadline": "30/06/2026",
              "completedDate": "28/06/2026",
              "status": "HOAN_THANH",
              "leadDept": "Công ty Cổ phần tập đoàn T&T",
              "coDepts": [
                "Sở Xây dựng"
              ]
            },
            {
              "id": "tt-t7",
              "name": "Thẩm định Báo cáo nghiên cứu khả thi đầu tư xây dựng",
              "deadline": "15/06/2027",
              "completedDate": "11/07/2026",
              "status": "HOAN_THANH",
              "leadDept": "Công ty Cổ phần tập đoàn T&T",
              "coDepts": [
                "Sở Xây dựng"
              ]
            }
          ]
        },
        {
          "id": "proc-tt-3",
          "order": 3,
          "name": "Thủ tục 3: Môi trường, rừng, tài nguyên",
          "status": "HOAN_THANH_DUNG_HAN",
          "statusLabel": "Đã hoàn thành đúng hạn",
          "deadline": "30/04/2027",
          "completedDate": "12/07/2026",
          "taskCount": 1,
          "updatedTaskCount": 1,
          "completedTaskCount": 1,
          "leadDept": "Công ty Cổ phần tập đoàn T&T",
          "coDepts": [
            "Sở Nông nghiệp và Môi trường",
            "Sở Tài chính"
          ],
          "directDocsCount": 0,
          "tasks": [
            {
              "id": "tt-t8",
              "name": "Thẩm định và phê duyệt Báo cáo ĐTM",
              "deadline": "30/04/2027",
              "completedDate": "12/07/2026",
              "status": "HOAN_THANH",
              "leadDept": "Công ty Cổ phần tập đoàn T&T",
              "coDepts": [
                "Sở Nông nghiệp và Môi trường"
              ]
            }
          ]
        },
        {
          "id": "proc-tt-4",
          "order": 4,
          "name": "Thủ tục 4: Đất đai, GPMB, mặt bằng",
          "status": "CHAM_TIEN_DO",
          "statusLabel": "Chậm tiến độ",
          "deadline": "31/10/2027",
          "taskCount": 5,
          "updatedTaskCount": 1,
          "completedTaskCount": 1,
          "leadDept": "Công ty Cổ phần tập đoàn T&T",
          "coDepts": [
            "Sở Nông nghiệp và Môi trường",
            "Sở Tài chính",
            "UBND Phường Phố Hiến",
            "UBND Xã Cẩm Xuyên"
          ],
          "directDocsCount": 0,
          "tasks": [
            {
              "id": "tt-t9",
              "name": "Thông báo thu hồi đất thực hiện dự án đô thị",
              "deadline": "15/08/2026",
              "completedDate": "10/08/2026",
              "status": "HOAN_THANH",
              "leadDept": "UBND Phường Phố Hiến",
              "coDepts": [
                "Sở Nông nghiệp và Môi trường"
              ]
            },
            {
              "id": "tt-t10",
              "name": "Hoàn thành hồ sơ, thủ tục thu hồi đất, bồi thường, hỗ trợ, tái định cư/GPMB (nếu Nhà nước thu hồi đất)",
              "deadline": "05/10/2026",
              "status": "CHAM_TIEN_DO",
              "leadDept": "UBND Phường Phố Hiến",
              "coDepts": [
                "Sở Nông nghiệp và Môi trường",
                "Công ty Cổ phần tập đoàn T&T"
              ]
            },
            {
              "id": "tt-t11",
              "name": "Kiểm đếm đất đai và tài sản trên đất của các hộ dân",
              "deadline": "15/11/2026",
              "status": "CON_HAN",
              "leadDept": "UBND Phường Phố Hiến",
              "coDepts": [
                "Sở Nông nghiệp và Môi trường"
              ]
            },
            {
              "id": "tt-t12",
              "name": "Lập và niêm yết công khai phương án bồi thường",
              "deadline": "30/12/2026",
              "status": "CON_HAN",
              "leadDept": "UBND Phường Phố Hiến",
              "coDepts": [
                "Sở Tài chính"
              ]
            },
            {
              "id": "tt-t13",
              "name": "Bàn giao đất sạch trên thực địa và giao đất có thu tiền",
              "deadline": "31/10/2027",
              "status": "CON_HAN",
              "leadDept": "Sở Nông nghiệp và Môi trường",
              "coDepts": [
                "Công ty Cổ phần tập đoàn T&T"
              ]
            }
          ]
        },
        {
          "id": "proc-tt-5",
          "order": 5,
          "name": "Thủ tục 5: Thiết kế, xây dựng, PCCC, đấu nối",
          "status": "CON_HAN",
          "statusLabel": "Còn hạn",
          "deadline": "30/11/2027",
          "taskCount": 6,
          "updatedTaskCount": 1,
          "completedTaskCount": 1,
          "leadDept": "Công ty Cổ phần tập đoàn T&T",
          "coDepts": [
            "Sở Tài chính",
            "Sở Xây dựng"
          ],
          "directDocsCount": 0,
          "tasks": [
            {
              "id": "tt-t14",
              "name": "Khảo sát lập thiết kế bản vẽ thi công hạ tầng đô thị",
              "deadline": "10/09/2026",
              "completedDate": "05/09/2026",
              "status": "HOAN_THANH",
              "leadDept": "Công ty Cổ phần tập đoàn T&T",
              "coDepts": [
                "Sở Xây dựng"
              ]
            },
            {
              "id": "tt-t15",
              "name": "Thẩm duyệt thiết kế phòng cháy chữa cháy",
              "deadline": "15/12/2026",
              "status": "CON_HAN",
              "leadDept": "Công ty Cổ phần tập đoàn T&T",
              "coDepts": [
                "Công an tỉnh"
              ]
            },
            {
              "id": "tt-t16",
              "name": "Thỏa thuận đấu nối cấp điện, cấp thoát nước và giao thông",
              "deadline": "20/01/2027",
              "status": "CON_HAN",
              "leadDept": "Công ty Cổ phần tập đoàn T&T",
              "coDepts": [
                "Sở Xây dựng"
              ]
            },
            {
              "id": "tt-t17",
              "name": "Thẩm định thiết kế cơ sở và bản vẽ thi công",
              "deadline": "15/03/2027",
              "status": "CON_HAN",
              "leadDept": "Sở Xây dựng",
              "coDepts": [
                "Công ty Cổ phần tập đoàn T&T"
              ]
            },
            {
              "id": "tt-t18",
              "name": "Cấp Giấy phép xây dựng công trình",
              "deadline": "30/05/2027",
              "status": "CON_HAN",
              "leadDept": "Sở Xây dựng",
              "coDepts": [
                "Công ty Cổ phần tập đoàn T&T"
              ]
            },
            {
              "id": "tt-t19",
              "name": "Lựa chọn tổng thầu thi công hạ tầng",
              "deadline": "30/11/2027",
              "status": "CON_HAN",
              "leadDept": "Công ty Cổ phần tập đoàn T&T",
              "coDepts": []
            }
          ]
        }
      ]
    },
    "landClearanceStage": {
      "totalArea": 52.8,
      "surveyedArea": 52.8,
      "surveyedPercent": 100,
      "handedOverArea": 22.2,
      "handedOverPercent": 42,
      "totalPlots": 680,
      "surveyedPlots": 680,
      "handedOverPlots": 285,
      "compensationPlan": {
        "totalCompensationAmount": 680,
        "paidAmount": 290,
        "paidPercent": 42.6,
        "totalHouseholds": 360,
        "paidHouseholds": 185,
        "unresolvedHouseholds": 175,
        "resettlementArrangement": "Bố trí tại Khu dân cư đô thị mới Phường Phố Hiến."
      },
      "clearanceStatus": "CHAM_TIEN_DO",
      "clearanceNotes": "175 hộ dân chưa nhận tiền do kiến nghị về giá bồi thường đất nông nghiệp và đất ở ven sông.",
      "landTypes": {
        "agriculturalLand": 38,
        "residentialLand": 9.5,
        "publicLand": 5.3
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "52.8/52.8 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "37/52.8 ha",
          "percent": 70,
          "status": "VUONG_MAC",
          "note": "Vướng mắc một số thửa đất chưa đồng thuận đơn giá đất ở."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "151/360 hộ (22.2 ha)",
          "percent": 42,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 290 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Đã bảo vệ thi công 3/5 vị trí",
          "percent": 60,
          "status": "DANG_THUC_HIEN",
          "note": "Đang hoàn thiện hồ sơ cưỡng chế thu hồi đất theo đúng quy định pháp luật."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 10,
      "constructionPlanNotes": "Đang san nền cục bộ phần diện tích 22ha đã sạch mặt bằng.",
      "items": [],
      "constructionStatus": "DUNG_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": true,
      "riskLevel": "CHAM_TIEN_DO",
      "delayedStage": "THU_TUC_DAU_TU",
      "delayedStageLabel": "Đất đai, GPMB, mặt bằng",
      "bottleneckLocation": "Thủ tục: Đất đai, GPMB, mặt bằng. Công việc: Hoàn thành hồ sơ, thủ tục thu hồi đất, bồi thường, hỗ trợ, tái định cư/GPMB (nếu Nhà nước thu hồi đất) đã hết hạn ngày 05/10/2026",
      "leadDepartment": "Công ty Cổ phần tập đoàn T&T",
      "cooperatingDepartments": [
        "Sở Xây dựng",
        "Sở Tài chính",
        "Sở Nông nghiệp và Môi trường",
        "Công ty Cổ phần tập đoàn T&T",
        "UBND Phường Phố Hiến",
        "UBND Xã Cẩm Xuyên"
      ],
      "detailedDifficulties": "Công việc hoàn thành hồ sơ, thủ tục thu hồi đất, bồi thường, hỗ trợ tái định cư/GPMB bị quá hạn từ ngày 05/10/2026; 175 hộ dân tại Phường Phố Hiến và Xã Cẩm Xuyên chưa thống nhất đơn giá; tiến độ thẩm định báo cáo NCKT hạng mục công trình trên đất tại Sở Xây dựng bị kéo dài.",
      "proposalsAndRecommendations": "Yêu cầu Sở Xây dựng, Sở Tài chính, Sở Nông nghiệp và Môi trường phối hợp Công ty Cổ phần tập đoàn T&T và UBND Phường Phố Hiến hoàn tất phương án bồi thường hỗ trợ; báo cáo UBND tỉnh trước ngày 15/11/2026.",
      "expediteHistory": [
        {
          "id": "exp-tt-1",
          "date": "2026-10-06",
          "action": "Phiếu nhắc việc khẩn số 112/PNV-UBND",
          "signer": "Chủ tịch UBND tỉnh",
          "content": "Dự án chậm mốc hoàn thành hồ sơ thu hồi đất ngày 05/10/2026, yêu cầu giải quyết dứt điểm.",
          "feedbackDeadline": "2026-10-25"
        }
      ]
    },
    "unresolvedIssues": "Chậm mốc hoàn thành hồ sơ thủ tục thu hồi đất, bồi thường tái định cư ngày 05/10/2026; 175 hộ chưa nhận tiền.",
    "capitalBreakdown": {
      "centralBudget": 0,
      "localBudget": 184.4,
      "odaBudget": 0,
      "socialBudget": 3502.6
    },
    "settlementStage": {
      "settlementProgress": 10,
      "totalContractValue": 3392,
      "totalAcceptedValue": 1055.4,
      "totalSettledValue": 0,
      "settlementStatus": "CHUA_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-21-1",
          "contractNo": "HĐ-XL-01/18.02.13.UB.01",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Tổng công ty Xây dựng số 1 (CC1)",
          "contractValue": 2396.6,
          "acceptedValue": 838.8,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-21-2",
          "contractNo": "HĐ-TB-02/18.02.13.UB.01",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 811.1,
          "acceptedValue": 152.1,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-21-3",
          "contractNo": "HĐ-TV-03/18.02.13.UB.01",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 184.4,
          "acceptedValue": 64.5,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Tiến độ thực hiện dự án bị chậm so với kế hoạch ban đầu do vướng mắc kéo dài trong công tác GPMB và hoàn thiện thủ tục. Cần sự vào cuộc quyết liệt của các cấp ngành.",
      "strengths": "Chủ đầu tư đã chủ động huy động nguồn vốn; đã hoàn thành phê duyệt thiết kế bản vẽ thi công và các thủ tục pháp lý cơ bản.",
      "drawbacks": "Công việc hoàn thành hồ sơ, thủ tục thu hồi đất, bồi thường, hỗ trợ tái định cư/GPMB bị quá hạn từ ngày 05/10/2026; 175 hộ dân tại Phường Phố Hiến và Xã Cẩm Xuyên chưa thống nhất đơn giá; tiến độ thẩm định báo cáo NCKT hạng mục công trình trên đất tại Sở Xây dựng bị kéo dài.",
      "direction": "Yêu cầu Sở Xây dựng, Sở Tài chính, Sở Nông nghiệp và Môi trường phối hợp Công ty Cổ phần tập đoàn T&T và UBND Phường Phố Hiến hoàn tất phương án bồi thường hỗ trợ; báo cáo UBND tỉnh trước ngày 15/11/2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-22",
    "code": "DA-DN-02",
    "name": "Dự án Tổ hợp nông nghiệp hữu cơ tuần hoàn Organic Quế Lâm Lam Hồng",
    "sector": "NONG_NGHIEP",
    "capitalSource": "NGOAI_NSNN",
    "investor": "Công ty TNHH MTV Nông nghiệp Organic Quế Lâm Lam Hồng",
    "managingDept": "Sở Nông nghiệp và Môi trường",
    "district": "Xã Cẩm Xuyên, Xã Ân Thi",
    "totalInvestment": 1250,
    "disbursedAmount": 680,
    "progress": 55,
    "status": "DANG_TRIEN_KHAI",
    "currentStage": "THU_TUC_DAU_TU",
    "startDate": "2024-03-20",
    "finishDate": "2027-11-30",
    "landArea": 65,
    "landClearanceProgress": 75,
    "landClearanceArea": "48.7 ha / 65 ha",
    "landClearanceNote": "Đã hoàn thành 3/5 thủ tục đúng hạn theo quy định.",
    "bottlenecks": [],
    "milestones": [
      {
        "name": "Chấp thuận chủ trương đầu tư",
        "date": "2024-03-20",
        "status": "HOAN_THANH"
      },
      {
        "name": "Phê duyệt quy hoạch 1/500",
        "date": "2024-11-05",
        "status": "HOAN_THANH"
      },
      {
        "name": "Khởi công khu chế biến phân bón hữu cơ vi sinh",
        "date": "2025-06-30",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Quyết định số 88/QĐ-UBND tỉnh"
    ],
    "coordinates": [
      20.8,
      106.14
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "88/QĐ-UBND",
      "policyDecisionDate": "2024-03-20",
      "currentStep": "Đang thực hiện thủ tục đất đai GPMB và thẩm định thiết kế BVTC",
      "procedureStatus": "DANG_THUC_HIEN",
      "procedures": [
        {
          "id": "proc-ql-1",
          "order": 1,
          "name": "Thủ tục 1: Các thủ tục về đầu tư, doanh nghiệp, góp vốn",
          "status": "HOAN_THANH_DUNG_HAN",
          "statusLabel": "Đã hoàn thành đúng hạn",
          "deadline": "31/08/2027",
          "completedDate": "27/07/2026",
          "taskCount": 2,
          "updatedTaskCount": 2,
          "completedTaskCount": 2,
          "leadDept": "Công ty TNHH MTV Nông nghiệp Organic Quế Lâm Lam Hồng",
          "coDepts": [
            "Sở Tài chính"
          ],
          "directDocsCount": 0,
          "tasks": []
        },
        {
          "id": "proc-ql-2",
          "order": 2,
          "name": "Thủ tục 2: Quy hoạch, khảo sát, chuẩn bị dự án",
          "status": "HOAN_THANH_DUNG_HAN",
          "statusLabel": "Đã hoàn thành đúng hạn",
          "deadline": "15/06/2027",
          "completedDate": "11/07/2026",
          "taskCount": 5,
          "updatedTaskCount": 5,
          "completedTaskCount": 5,
          "leadDept": "Công ty TNHH MTV Nông nghiệp Organic Quế Lâm Lam Hồng",
          "coDepts": [
            "Sở Xây dựng",
            "Sở Tài chính"
          ],
          "directDocsCount": 0,
          "tasks": []
        },
        {
          "id": "proc-ql-3",
          "order": 3,
          "name": "Thủ tục 3: Môi trường, rừng, tài nguyên",
          "status": "HOAN_THANH_DUNG_HAN",
          "statusLabel": "Đã hoàn thành đúng hạn",
          "deadline": "30/04/2027",
          "completedDate": "12/07/2026",
          "taskCount": 1,
          "updatedTaskCount": 1,
          "completedTaskCount": 1,
          "leadDept": "Công ty TNHH MTV Nông nghiệp Organic Quế Lâm Lam Hồng",
          "coDepts": [
            "Sở Nông nghiệp và Môi trường",
            "Sở Tài chính"
          ],
          "directDocsCount": 0,
          "tasks": []
        },
        {
          "id": "proc-ql-4",
          "order": 4,
          "name": "Thủ tục 4: Đất đai, GPMB, mặt bằng",
          "status": "CON_HAN",
          "statusLabel": "Còn hạn",
          "deadline": "31/10/2027",
          "taskCount": 5,
          "updatedTaskCount": 1,
          "completedTaskCount": 1,
          "leadDept": "Công ty TNHH MTV Nông nghiệp Organic Quế Lâm Lam Hồng",
          "coDepts": [
            "Sở Nông nghiệp và Môi trường",
            "Sở Tài chính",
            "UBND Xã Cẩm Xuyên"
          ],
          "directDocsCount": 0,
          "tasks": []
        },
        {
          "id": "proc-ql-5",
          "order": 5,
          "name": "Thủ tục 5: Thiết kế, xây dựng, PCCC, đấu nối",
          "status": "CON_HAN",
          "statusLabel": "Còn hạn",
          "deadline": "30/11/2027",
          "taskCount": 6,
          "updatedTaskCount": 1,
          "completedTaskCount": 1,
          "leadDept": "Công ty TNHH MTV Nông nghiệp Organic Quế Lâm Lam Hồng",
          "coDepts": [
            "Sở Tài chính",
            "Sở Xây dựng"
          ],
          "directDocsCount": 0,
          "tasks": []
        }
      ]
    },
    "landClearanceStage": {
      "totalArea": 65,
      "surveyedArea": 65,
      "surveyedPercent": 100,
      "handedOverArea": 48.7,
      "handedOverPercent": 75,
      "totalPlots": 420,
      "surveyedPlots": 420,
      "handedOverPlots": 315,
      "compensationPlan": {
        "totalCompensationAmount": 180,
        "paidAmount": 135,
        "paidPercent": 75,
        "totalHouseholds": 210,
        "paidHouseholds": 180,
        "unresolvedHouseholds": 30,
        "resettlementArrangement": "Không có tái định cư."
      },
      "clearanceStatus": "DANG_THUC_HIEN",
      "clearanceNotes": "Đang chi trả đợt 2 cho các hộ.",
      "landTypes": {
        "agriculturalLand": 46.8,
        "residentialLand": 11.7,
        "publicLand": 6.5
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "65/65 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "65/65 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "158/210 hộ (48.7 ha)",
          "percent": 75,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 135 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 35,
      "constructionPlanNotes": "Đang thi công nhà xưởng ủ men vi sinh.",
      "items": [],
      "constructionStatus": "DUNG_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Đúng tiến độ",
      "bottleneckLocation": "Đúng tiến độ",
      "leadDepartment": "Công ty TNHH MTV Nông nghiệp Organic Quế Lâm Lam Hồng",
      "cooperatingDepartments": [
        "Sở Nông nghiệp và Môi trường",
        "Sở Tài chính",
        "UBND Xã Cẩm Xuyên"
      ],
      "detailedDifficulties": "Dự án triển khai bài bản, tuân thủ đúng tiến độ đã cam kết.",
      "proposalsAndRecommendations": "Hỗ trợ doanh nghiệp hoàn thiện đấu nối điện lưới 35kV phục vụ sản xuất.",
      "expediteHistory": []
    },
    "unresolvedIssues": "Thủ tục đầu tư 3/5 đã hoàn thành đúng hạn; tiến độ đảm bảo",
    "capitalBreakdown": {
      "centralBudget": 0,
      "localBudget": 62.5,
      "odaBudget": 0,
      "socialBudget": 1187.5
    },
    "settlementStage": {
      "settlementProgress": 10,
      "totalContractValue": 1150,
      "totalAcceptedValue": 601.6,
      "totalSettledValue": 0,
      "settlementStatus": "CHUA_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-22-1",
          "contractNo": "HĐ-XL-01/DA-DN-02",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Tổng công ty Xây dựng số 1 (CC1)",
          "contractValue": 812.5,
          "acceptedValue": 446.9,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-22-2",
          "contractNo": "HĐ-TB-02/DA-DN-02",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 275,
          "acceptedValue": 120.3,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-22-3",
          "contractNo": "HĐ-TV-03/DA-DN-02",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 62.5,
          "acceptedValue": 34.4,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Dự án được triển khai cơ bản bám sát kế hoạch tiến độ; công tác phối hợp giữa Chủ đầu tư và chính quyền địa phương diễn ra đồng bộ, hiệu quả.",
      "strengths": "Mặt bằng sạch bàn giao đúng mốc thời gian cam kết; nhà thầu tập trung tối đa nhân lực, máy móc thi công 3 ca liên tục, đảm bảo an toàn lao động và chất lượng công trình.",
      "drawbacks": "Thời tiết mưa bão cục bộ làm ảnh hưởng một phần đến công tác đào đắp nền, cần tiếp tục đẩy nhanh giải ngân vốn.",
      "direction": "Tiếp tục duy trì nhịp độ thi công; thực hiện nghiệm thu cuốn chiếu từng hạng mục để đẩy nhanh tỷ lệ giải ngân vốn năm 2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-23",
    "code": "DA-DN-03",
    "name": "Dự án Khu công nghiệp sạch Sóc Sơn - Ân Thi (giai đoạn 1)",
    "sector": "XAY_DUNG_DAN_DUNG",
    "capitalSource": "NGOAI_NSNN",
    "investor": "Công ty CP Đầu tư Phát triển KCN Hưng Yên (Liên doanh Hàn Quốc)",
    "managingDept": "Ban Quản lý các KCN tỉnh Hưng Yên",
    "district": "Xã Ân Thi, Xã Quang Hưng",
    "totalInvestment": 4180,
    "disbursedAmount": 1650,
    "progress": 42,
    "status": "CHAM_TIEN_DO",
    "currentStage": "GIAI_PHONG_MAT_BANG",
    "startDate": "2023-11-10",
    "finishDate": "2027-10-30",
    "landArea": 143,
    "landClearanceProgress": 68,
    "landClearanceArea": "97.2 ha / 143 ha",
    "landClearanceNote": "Vướng 65 hộ dân chưa nhận tiền do kiến nghị về giá đất bồi thường nông nghiệp.",
    "bottlenecks": [
      "65 hộ dân Xã Ân Thi khiếu nại về ranh giới thu hồi đất",
      "Chậm hoàn thành hồ sơ chuyển đổi 18ha đất lúa 2 vụ"
    ],
    "milestones": [
      {
        "name": "Khởi công san nền đợt 1",
        "date": "2024-04-15",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Quyết định số 28/QĐ-TTg của Thủ tướng Chính phủ"
    ],
    "coordinates": [
      20.815,
      106.115
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "28/QĐ-TTg",
      "policyDecisionDate": "2023-03-20",
      "currentStep": "Giải phóng mặt bằng phân kỳ 2 và thi công hạ tầng trạm xử lý nước thải",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 143,
      "surveyedArea": 143,
      "surveyedPercent": 100,
      "handedOverArea": 97.2,
      "handedOverPercent": 68,
      "totalPlots": 1850,
      "surveyedPlots": 1850,
      "handedOverPlots": 1258,
      "compensationPlan": {
        "totalCompensationAmount": 850,
        "paidAmount": 580,
        "paidPercent": 68.2,
        "totalHouseholds": 620,
        "paidHouseholds": 555,
        "unresolvedHouseholds": 65,
        "resettlementArrangement": "Khu tái định cư Xã Ân Thi đã giao đất cho 12 hộ phải di dời."
      },
      "clearanceStatus": "CHAM_TIEN_DO",
      "clearanceNotes": "65 hộ tại Xã Ân Thi chưa đồng thuận giá đền bù cây trồng và đất lúa.",
      "landTypes": {
        "agriculturalLand": 103,
        "residentialLand": 25.7,
        "publicLand": 14.3
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "143/143 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "111.5/143 ha",
          "percent": 78,
          "status": "VUONG_MAC",
          "note": "Vướng mắc một số thửa đất chưa đồng thuận đơn giá đất ở."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "422/620 hộ (97.2 ha)",
          "percent": 68,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 580 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Đã bảo vệ thi công 3/5 vị trí",
          "percent": 60,
          "status": "DANG_THUC_HIEN",
          "note": "Đang hoàn thiện hồ sơ cưỡng chế thu hồi đất theo đúng quy định pháp luật."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 38,
      "constructionPlanNotes": "Đã hoàn thành san nền 80ha giai đoạn 1 và đường trục chính KCN.",
      "items": [],
      "constructionStatus": "DUNG_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": true,
      "riskLevel": "CHAM_TIEN_DO",
      "delayedStage": "GIAI_PHONG_MAT_BANG",
      "delayedStageLabel": "Giải phóng mặt bằng giai đoạn 2",
      "bottleneckLocation": "Diện tích 45.8ha đất nông nghiệp tại Xã Ân Thi",
      "leadDepartment": "Ban Quản lý các KCN tỉnh Hưng Yên",
      "cooperatingDepartments": [
        "UBND Xã Ân Thi",
        "Sở Nông nghiệp và Môi trường",
        "Sở Tài chính"
      ],
      "detailedDifficulties": "65 hộ dân có diện tích đất nông nghiệp bị thu hồi đòi mức giá bồi thường cao hơn khung quy định của tỉnh; thủ tục chuyển đổi mục đích sử dụng đất trồng lúa gửi Bộ NN&PTNT đang chờ ý kiến thẩm định.",
      "proposalsAndRecommendations": "Đề nghị UBND Xã Ân Thi củng cố hồ sơ pháp lý, tổ chức đối thoại công khai lần 2; Sở Nông nghiệp và Môi trường trực tiếp làm việc với Cục Trồng trọt tháo gỡ chỉ tiêu đất lúa.",
      "expediteHistory": [
        {
          "id": "exp-23-1",
          "date": "2026-09-08",
          "action": "Thông báo kết luận số 168/TB-UBND",
          "signer": "Chủ tịch UBND tỉnh",
          "content": "Đôn đốc tháo gỡ khó khăn GPMB KCN sạch Ân Thi bàn giao cho đối tác Hàn Quốc.",
          "feedbackDeadline": "2026-11-15"
        }
      ]
    },
    "unresolvedIssues": "Vướng 65 hộ dân Xã Ân Thi khiếu nại giá bồi thường đất lúa; chậm bàn giao 45.8ha giai đoạn 2.",
    "capitalBreakdown": {
      "centralBudget": 0,
      "localBudget": 209,
      "odaBudget": 0,
      "socialBudget": 3971
    },
    "settlementStage": {
      "settlementProgress": 10,
      "totalContractValue": 3845.6,
      "totalAcceptedValue": 1481.8,
      "totalSettledValue": 0,
      "settlementStatus": "CHUA_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-23-1",
          "contractNo": "HĐ-XL-01/DA-DN-03",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Tổng công ty Xây dựng số 1 (CC1)",
          "contractValue": 2717,
          "acceptedValue": 1141.1,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-23-2",
          "contractNo": "HĐ-TB-02/DA-DN-03",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 919.6,
          "acceptedValue": 252.9,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-23-3",
          "contractNo": "HĐ-TV-03/DA-DN-03",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 209,
          "acceptedValue": 87.8,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Tiến độ thực hiện dự án bị chậm so với kế hoạch ban đầu do vướng mắc kéo dài trong công tác GPMB và hoàn thiện thủ tục. Cần sự vào cuộc quyết liệt của các cấp ngành.",
      "strengths": "Chủ đầu tư đã chủ động huy động nguồn vốn; đã hoàn thành phê duyệt thiết kế bản vẽ thi công và các thủ tục pháp lý cơ bản.",
      "drawbacks": "65 hộ dân có diện tích đất nông nghiệp bị thu hồi đòi mức giá bồi thường cao hơn khung quy định của tỉnh; thủ tục chuyển đổi mục đích sử dụng đất trồng lúa gửi Bộ NN&PTNT đang chờ ý kiến thẩm định.",
      "direction": "Đề nghị UBND Xã Ân Thi củng cố hồ sơ pháp lý, tổ chức đối thoại công khai lần 2; Sở Nông nghiệp và Môi trường trực tiếp làm việc với Cục Trồng trọt tháo gỡ chỉ tiêu đất lúa.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-24",
    "code": "DA-DN-04",
    "name": "Dự án Khu đô thị sinh thái Ecopark giai đoạn 2 (Xã Văn Giang)",
    "sector": "XAY_DUNG_DAN_DUNG",
    "capitalSource": "NGOAI_NSNN",
    "investor": "Tập đoàn Ecopark",
    "managingDept": "Sở Xây dựng",
    "district": "Xã Văn Giang",
    "totalInvestment": 12500,
    "disbursedAmount": 9200,
    "progress": 85,
    "status": "DANG_TRIEN_KHAI",
    "currentStage": "THI_CONG_XAY_DUNG",
    "startDate": "2021-08-10",
    "finishDate": "2027-12-31",
    "landArea": 220,
    "landClearanceProgress": 100,
    "landClearanceArea": "220 ha / 220 ha",
    "landClearanceNote": "100% GPMB sạch.",
    "bottlenecks": [],
    "milestones": [
      {
        "name": "Khởi công phân khu vịnh đảo",
        "date": "2021-08-10",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Quyết định phê duyệt điều chỉnh quy hoạch 1/500"
    ],
    "coordinates": [
      20.94,
      105.93
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "112/QĐ-UBND",
      "policyDecisionDate": "2020-05-15",
      "currentStep": "Thi công cất nóc các tháp căn hộ ven hồ và công viên sinh thái",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 220,
      "surveyedArea": 220,
      "surveyedPercent": 100,
      "handedOverArea": 220,
      "handedOverPercent": 100,
      "totalPlots": 2800,
      "surveyedPlots": 2800,
      "handedOverPlots": 2800,
      "compensationPlan": {
        "totalCompensationAmount": 2400,
        "paidAmount": 2400,
        "paidPercent": 100,
        "totalHouseholds": 1650,
        "paidHouseholds": 1650,
        "unresolvedHouseholds": 0,
        "resettlementArrangement": "Hoàn tất."
      },
      "clearanceStatus": "HOAN_THANH",
      "clearanceNotes": "Hoàn tất.",
      "landTypes": {
        "agriculturalLand": 158.4,
        "residentialLand": 39.6,
        "publicLand": 22
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "220/220 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "220/220 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "1650/1650 hộ (220 ha)",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã chi trả 2400 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 85,
      "constructionPlanNotes": "Thi công hoàn thiện mặt ngoài các tòa tháp chung cư cao cấp.",
      "items": [
        {
          "id": "c24-1",
          "name": "Phân khu căn hộ khoáng nóng SwanLake",
          "contractor": "Coteccons",
          "plannedProgress": 85,
          "actualProgress": 85,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 12500,
          "disbursedCapital": 10625,
          "disbursementRate": 85
        }
      ],
      "constructionStatus": "DUNG_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Đúng tiến độ",
      "bottleneckLocation": "Thông suốt",
      "leadDepartment": "Tập đoàn Ecopark",
      "cooperatingDepartments": [
        "Sở Xây dựng",
        "UBND Xã Văn Giang"
      ],
      "detailedDifficulties": "Dự án triển khai với chất lượng và tiến độ kiểu mẫu.",
      "proposalsAndRecommendations": "Đảm bảo đồng bộ hạ tầng kết nối với đường Vành đai 4.",
      "expediteHistory": []
    },
    "unresolvedIssues": "Tiến độ thi công rất tốt; đạt 85%",
    "capitalBreakdown": {
      "centralBudget": 0,
      "localBudget": 625,
      "odaBudget": 0,
      "socialBudget": 11875
    },
    "settlementStage": {
      "settlementProgress": 68,
      "totalContractValue": 11500,
      "totalAcceptedValue": 9672,
      "totalSettledValue": 0,
      "settlementStatus": "DANG_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-24-1",
          "contractNo": "HĐ-XL-01/DA-DN-04",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Coteccons",
          "contractValue": 8125,
          "acceptedValue": 6906.3,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-24-2",
          "contractNo": "HĐ-TB-02/DA-DN-04",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 2750,
          "acceptedValue": 2234.4,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-24-3",
          "contractNo": "HĐ-TV-03/DA-DN-04",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 625,
          "acceptedValue": 531.3,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Dự án được triển khai cơ bản bám sát kế hoạch tiến độ; công tác phối hợp giữa Chủ đầu tư và chính quyền địa phương diễn ra đồng bộ, hiệu quả.",
      "strengths": "Mặt bằng sạch bàn giao đúng mốc thời gian cam kết; nhà thầu tập trung tối đa nhân lực, máy móc thi công 3 ca liên tục, đảm bảo an toàn lao động và chất lượng công trình.",
      "drawbacks": "Thời tiết mưa bão cục bộ làm ảnh hưởng một phần đến công tác đào đắp nền, cần tiếp tục đẩy nhanh giải ngân vốn.",
      "direction": "Tiếp tục duy trì nhịp độ thi công; thực hiện nghiệm thu cuốn chiếu từng hạng mục để đẩy nhanh tỷ lệ giải ngân vốn năm 2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-25",
    "code": "DA-DN-05",
    "name": "Dự án Nhà máy sản xuất linh kiện điện tử thông minh Pegatron Hưng Yên (KCN Thăng Long II)",
    "sector": "XAY_DUNG_DAN_DUNG",
    "capitalSource": "NGOAI_NSNN",
    "investor": "Tập đoàn Pegatron (Đài Loan)",
    "managingDept": "Ban Quản lý các KCN tỉnh Hưng Yên",
    "district": "Phường Mỹ Hào, Xã Liêu Xá",
    "totalInvestment": 5800,
    "disbursedAmount": 2450,
    "progress": 48,
    "status": "CHAM_TIEN_DO",
    "currentStage": "THI_CONG_XAY_DUNG",
    "startDate": "2023-12-05",
    "finishDate": "2026-12-31",
    "landArea": 32,
    "landClearanceProgress": 100,
    "landClearanceArea": "32 ha / 32 ha",
    "landClearanceNote": "Mặt bằng sạch trong KCN.",
    "bottlenecks": [
      "Chậm thẩm duyệt nghiệm thu phòng cháy chữa cháy hệ thống phòng sạch",
      "Nhà thầu phụ kết cấu thép chậm bàn giao giàn không gian"
    ],
    "milestones": [
      {
        "name": "Khởi công xây dựng nhà xưởng 1",
        "date": "2023-12-05",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Giấy chứng nhận đăng ký đầu tư số 89/GCN-KCN"
    ],
    "coordinates": [
      20.905,
      106.035
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "89/GCN-KCN",
      "policyDecisionDate": "2023-08-10",
      "currentStep": "Lắp đặt kết cấu khung thép nhà xưởng chính và hệ thống cấp khí sạch",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 32,
      "surveyedArea": 32,
      "surveyedPercent": 100,
      "handedOverArea": 32,
      "handedOverPercent": 100,
      "totalPlots": 1,
      "surveyedPlots": 1,
      "handedOverPlots": 1,
      "compensationPlan": {
        "totalCompensationAmount": 280,
        "paidAmount": 280,
        "paidPercent": 100,
        "totalHouseholds": 0,
        "paidHouseholds": 0,
        "unresolvedHouseholds": 0,
        "resettlementArrangement": "Đất sạch KCN."
      },
      "clearanceStatus": "HOAN_THANH",
      "clearanceNotes": "Hoàn tất.",
      "landTypes": {
        "agriculturalLand": 23,
        "residentialLand": 5.8,
        "publicLand": 3.2
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "32/32 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "29.4/32 ha",
          "percent": 92,
          "status": "VUONG_MAC",
          "note": "Vướng mắc một số thửa đất chưa đồng thuận đơn giá đất ở."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "350/350 hộ (32 ha)",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã chi trả 280 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 48,
      "constructionPlanNotes": "Chậm tiến độ lắp dựng giàn kết cấu thép do nhà máy gia công chậm giao hàng.",
      "items": [
        {
          "id": "c25-1",
          "name": "Nhà xưởng 3 tầng diện tích 60.000m2",
          "contractor": "Công ty TNHH Xây dựng Delta",
          "plannedProgress": 65,
          "actualProgress": 48,
          "status": "CHAM_TIEN_DO",
          "allocatedCapital": 5800,
          "disbursedCapital": 2784,
          "disbursementRate": 48
        }
      ],
      "constructionStatus": "CHAM_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": true,
      "riskLevel": "CHAM_TIEN_DO",
      "delayedStage": "THI_CONG_XAY_DUNG",
      "delayedStageLabel": "Thi công nhà xưởng & Thẩm duyệt PCCC",
      "bottleneckLocation": "Nhà xưởng sản xuất số 1 tại KCN Thăng Long II (Xã Liêu Xá)",
      "leadDepartment": "Ban Quản lý các KCN tỉnh Hưng Yên",
      "cooperatingDepartments": [
        "Sở Xây dựng",
        "Công an tỉnh (Phòng Cảnh sát PCCC)",
        "Tập đoàn Pegatron"
      ],
      "detailedDifficulties": "Nhà thầu thi công lắp dựng khung kết cấu thép bị chậm 45 ngày; hồ sơ thẩm duyệt điều chỉnh thiết kế hệ thống chữa cháy tự động bằng khí FM-200 đang chờ Cục Cảnh sát PCCC & CNCH phản hồi.",
      "proposalsAndRecommendations": "Đề nghị Ban Quản lý các KCN tỉnh hỗ trợ doanh nghiệp làm việc với cơ quan PCCC đẩy nhanh thẩm duyệt; yêu cầu tổng thầu tăng ca lắp dựng khung nhà xưởng.",
      "expediteHistory": [
        {
          "id": "exp-25-1",
          "date": "2026-09-25",
          "action": "Phiếu đôn đốc số 78/PĐĐ-BQL",
          "signer": "Trưởng Ban Quản lý các KCN",
          "content": "Đôn đốc tổng thầu cam kết bù tiến độ thi công nhà xưởng Pegatron.",
          "feedbackDeadline": "2026-11-10"
        }
      ]
    },
    "unresolvedIssues": "Chậm thi công khung kết cấu thép nhà xưởng; đang chờ thẩm duyệt PCCC hệ thống phòng sạch.",
    "capitalBreakdown": {
      "centralBudget": 0,
      "localBudget": 290,
      "odaBudget": 0,
      "socialBudget": 5510
    },
    "settlementStage": {
      "settlementProgress": 38,
      "totalContractValue": 5336,
      "totalAcceptedValue": 2395.4,
      "totalSettledValue": 0,
      "settlementStatus": "DANG_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-25-1",
          "contractNo": "HĐ-XL-01/DA-DN-05",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Công ty TNHH Xây dựng Delta",
          "contractValue": 3770,
          "acceptedValue": 1809.6,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-25-2",
          "contractNo": "HĐ-TB-02/DA-DN-05",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 1276,
          "acceptedValue": 446.6,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-25-3",
          "contractNo": "HĐ-TV-03/DA-DN-05",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 290,
          "acceptedValue": 139.2,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Tiến độ thực hiện dự án bị chậm so với kế hoạch ban đầu do vướng mắc kéo dài trong công tác GPMB và hoàn thiện thủ tục. Cần sự vào cuộc quyết liệt của các cấp ngành.",
      "strengths": "Chủ đầu tư đã chủ động huy động nguồn vốn; đã hoàn thành phê duyệt thiết kế bản vẽ thi công và các thủ tục pháp lý cơ bản.",
      "drawbacks": "Nhà thầu thi công lắp dựng khung kết cấu thép bị chậm 45 ngày; hồ sơ thẩm duyệt điều chỉnh thiết kế hệ thống chữa cháy tự động bằng khí FM-200 đang chờ Cục Cảnh sát PCCC & CNCH phản hồi.",
      "direction": "Đề nghị Ban Quản lý các KCN tỉnh hỗ trợ doanh nghiệp làm việc với cơ quan PCCC đẩy nhanh thẩm duyệt; yêu cầu tổng thầu tăng ca lắp dựng khung nhà xưởng.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-26",
    "code": "DA-DN-06",
    "name": "Dự án Khu cảng cạn ICD và Trung tâm dịch vụ Logistics Khoái Châu",
    "sector": "GIAO_THONG",
    "capitalSource": "NGOAI_NSNN",
    "investor": "Công ty Cổ phần Giao nhận Vận tải Con Ong (Bee Logistics)",
    "managingDept": "Sở Công Thương",
    "district": "Xã Khoái Châu",
    "totalInvestment": 2450,
    "disbursedAmount": 480,
    "progress": 28,
    "status": "CHUAN_BI_DAU_TU",
    "currentStage": "THU_TUC_DAU_TU",
    "startDate": "2024-08-01",
    "finishDate": "2028-06-30",
    "landArea": 55,
    "landClearanceProgress": 35,
    "landClearanceArea": "19.2 ha / 55 ha",
    "landClearanceNote": "Đang kiểm đếm đợt 1.",
    "bottlenecks": [],
    "milestones": [
      {
        "name": "Chấp thuận chủ trương đầu tư",
        "date": "2024-08-01",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Quyết định số 142/QĐ-UBND"
    ],
    "coordinates": [
      20.77,
      105.99
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "142/QĐ-UBND",
      "policyDecisionDate": "2024-08-01",
      "currentStep": "Thẩm định đồ án quy hoạch chi tiết 1/500 và thỏa thuận đấu nối đường thủy nội địa",
      "procedureStatus": "DANG_THUC_HIEN"
    },
    "landClearanceStage": {
      "totalArea": 55,
      "surveyedArea": 55,
      "surveyedPercent": 100,
      "handedOverArea": 19.2,
      "handedOverPercent": 35,
      "totalPlots": 650,
      "surveyedPlots": 650,
      "handedOverPlots": 227,
      "compensationPlan": {
        "totalCompensationAmount": 350,
        "paidAmount": 125,
        "paidPercent": 35.7,
        "totalHouseholds": 280,
        "paidHouseholds": 110,
        "unresolvedHouseholds": 170,
        "resettlementArrangement": "Khu tái định cư đang chuẩn bị."
      },
      "clearanceStatus": "DANG_THUC_HIEN",
      "clearanceNotes": "Đang bồi thường đất nông nghiệp.",
      "landTypes": {
        "agriculturalLand": 39.6,
        "residentialLand": 9.9,
        "publicLand": 5.5
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "55/55 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "55/55 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "98/280 hộ (19.2 ha)",
          "percent": 35,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 125 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 0,
      "constructionPlanNotes": "Chưa thi công xây lắp.",
      "items": [],
      "constructionStatus": "CHUA_KHOI_CONG"
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Đúng tiến độ",
      "bottleneckLocation": "Đúng tiến độ",
      "leadDepartment": "Sở Công Thương",
      "cooperatingDepartments": [
        "Sở Xây dựng",
        "UBND Xã Khoái Châu"
      ],
      "detailedDifficulties": "Thủ tục thẩm định quy hoạch tiến triển tốt.",
      "proposalsAndRecommendations": "Đẩy nhanh thỏa thuận mở bến cảng nội địa với Cục Đường thủy.",
      "expediteHistory": []
    },
    "unresolvedIssues": "Thủ tục quy hoạch và thỏa thuận mở bến thủy đang triển khai thuận lợi",
    "capitalBreakdown": {
      "centralBudget": 0,
      "localBudget": 122.5,
      "odaBudget": 0,
      "socialBudget": 2327.5
    },
    "settlementStage": {
      "settlementProgress": 10,
      "totalContractValue": 2254,
      "totalAcceptedValue": 534.1,
      "totalSettledValue": 0,
      "settlementStatus": "CHUA_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-26-1",
          "contractNo": "HĐ-XL-01/DA-DN-06",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Tổng công ty Xây dựng số 1 (CC1)",
          "contractValue": 1592.5,
          "acceptedValue": 445.9,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-26-2",
          "contractNo": "HĐ-TB-02/DA-DN-06",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 539,
          "acceptedValue": 53.9,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-26-3",
          "contractNo": "HĐ-TV-03/DA-DN-06",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 122.5,
          "acceptedValue": 34.3,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Dự án được triển khai cơ bản bám sát kế hoạch tiến độ; công tác phối hợp giữa Chủ đầu tư và chính quyền địa phương diễn ra đồng bộ, hiệu quả.",
      "strengths": "Mặt bằng sạch bàn giao đúng mốc thời gian cam kết; nhà thầu tập trung tối đa nhân lực, máy móc thi công 3 ca liên tục, đảm bảo an toàn lao động và chất lượng công trình.",
      "drawbacks": "Thời tiết mưa bão cục bộ làm ảnh hưởng một phần đến công tác đào đắp nền, cần tiếp tục đẩy nhanh giải ngân vốn.",
      "direction": "Tiếp tục duy trì nhịp độ thi công; thực hiện nghiệm thu cuốn chiếu từng hạng mục để đẩy nhanh tỷ lệ giải ngân vốn năm 2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-27",
    "code": "DA-DN-07",
    "name": "Dự án Nhà máy sản xuất thiết bị năng lượng mặt trời JA Solar Việt Nam (KCN Yên Mỹ)",
    "sector": "XAY_DUNG_DAN_DUNG",
    "capitalSource": "NGOAI_NSNN",
    "investor": "Tập đoàn JA Solar (Hồng Kông)",
    "managingDept": "Ban Quản lý các KCN tỉnh Hưng Yên",
    "district": "Xã Yên Mỹ",
    "totalInvestment": 6500,
    "disbursedAmount": 6500,
    "progress": 100,
    "status": "HOAN_THANH",
    "currentStage": "HOAN_THANH",
    "startDate": "2022-04-15",
    "finishDate": "2025-09-30",
    "landArea": 25,
    "landClearanceProgress": 100,
    "landClearanceArea": "25 ha / 25 ha",
    "landClearanceNote": "100% hoàn thành.",
    "bottlenecks": [],
    "milestones": [
      {
        "name": "Khánh thành nhà máy",
        "date": "2025-09-30",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Giấy chứng nhận đăng ký đầu tư số 55/GCN-KCN"
    ],
    "coordinates": [
      20.865,
      106.015
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "55/GCN-KCN",
      "policyDecisionDate": "2022-01-10",
      "currentStep": "Đã hoàn thành toàn bộ thủ tục nghiệm thu công trình và cấp phép hoạt động",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 25,
      "surveyedArea": 25,
      "surveyedPercent": 100,
      "handedOverArea": 25,
      "handedOverPercent": 100,
      "totalPlots": 1,
      "surveyedPlots": 1,
      "handedOverPlots": 1,
      "compensationPlan": {
        "totalCompensationAmount": 220,
        "paidAmount": 220,
        "paidPercent": 100,
        "totalHouseholds": 0,
        "paidHouseholds": 0,
        "unresolvedHouseholds": 0,
        "resettlementArrangement": "Đất KCN."
      },
      "clearanceStatus": "HOAN_THANH",
      "clearanceNotes": "Hoàn tất.",
      "landTypes": {
        "agriculturalLand": 18,
        "residentialLand": 4.5,
        "publicLand": 2.5
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "25/25 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "25/25 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "350/350 hộ (25 ha)",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã chi trả 220 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 100,
      "constructionPlanNotes": "Đã vận hành thương mại đạt 100% công suất thiết kế.",
      "items": [
        {
          "id": "c27-1",
          "name": "Nhà xưởng pin mặt trời công suất 5GW",
          "contractor": "Tổng thầu CTCI",
          "plannedProgress": 100,
          "actualProgress": 100,
          "status": "HOAN_THANH",
          "allocatedCapital": 6500,
          "disbursedCapital": 6500,
          "disbursementRate": 100
        }
      ],
      "constructionStatus": "HOAN_THANH"
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Hoàn thành",
      "bottleneckLocation": "Đã vận hành",
      "leadDepartment": "Ban Quản lý các KCN tỉnh Hưng Yên",
      "cooperatingDepartments": [
        "Sở Công Thương",
        "UBND Xã Yên Mỹ"
      ],
      "detailedDifficulties": "Nhà máy hoạt động xuất khẩu rất ổn định.",
      "proposalsAndRecommendations": "Tạo điều kiện thủ tục thông quan hàng hóa xuất nhập khẩu.",
      "expediteHistory": []
    },
    "unresolvedIssues": "Nhà máy đã hoàn thành và xuất khẩu sản phẩm ra thị trường quốc tế",
    "capitalBreakdown": {
      "centralBudget": 0,
      "localBudget": 325,
      "odaBudget": 0,
      "socialBudget": 6175
    },
    "settlementStage": {
      "settlementProgress": 100,
      "totalContractValue": 5980,
      "totalAcceptedValue": 5980,
      "totalSettledValue": 5980,
      "settlementStatus": "HOAN_THANH",
      "items": [
        {
          "id": "cnt-proj-27-1",
          "contractNo": "HĐ-XL-01/DA-DN-07",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Tổng thầu CTCI",
          "contractValue": 4225,
          "acceptedValue": 4225,
          "settledValue": 4225,
          "settlementStatus": "DA_QUYET_TOAN",
          "notes": "Đã được Sở Tài chính thẩm tra và phê duyệt quyết toán vốn đầu tư."
        },
        {
          "id": "cnt-proj-27-2",
          "contractNo": "HĐ-TB-02/DA-DN-07",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 1430,
          "acceptedValue": 1430,
          "settledValue": 1430,
          "settlementStatus": "DA_QUYET_TOAN",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-27-3",
          "contractNo": "HĐ-TV-03/DA-DN-07",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 325,
          "acceptedValue": 325,
          "settledValue": 325,
          "settlementStatus": "DA_QUYET_TOAN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Công trình đã hoàn thành, nghiệm thu đưa vào khai thác sử dụng và quyết toán 100% theo quy định."
    },
    "evaluation": {
      "generalAssessment": "Dự án được triển khai cơ bản bám sát kế hoạch tiến độ; công tác phối hợp giữa Chủ đầu tư và chính quyền địa phương diễn ra đồng bộ, hiệu quả.",
      "strengths": "Mặt bằng sạch bàn giao đúng mốc thời gian cam kết; nhà thầu tập trung tối đa nhân lực, máy móc thi công 3 ca liên tục, đảm bảo an toàn lao động và chất lượng công trình.",
      "drawbacks": "Thời tiết mưa bão cục bộ làm ảnh hưởng một phần đến công tác đào đắp nền, cần tiếp tục đẩy nhanh giải ngân vốn.",
      "direction": "Tiếp tục duy trì nhịp độ thi công; thực hiện nghiệm thu cuốn chiếu từng hạng mục để đẩy nhanh tỷ lệ giải ngân vốn năm 2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-28",
    "code": "DA-DN-08",
    "name": "Dự án Khu công nghiệp Lương Dụng Văn Giang",
    "sector": "XAY_DUNG_DAN_DUNG",
    "capitalSource": "NGOAI_NSNN",
    "capitalBreakdown": {
      "centralBudget": 0,
      "localBudget": 240,
      "odaBudget": 0,
      "socialBudget": 4610
    },
    "investor": "Công ty Cổ phần Phát triển Hạ tầng KCN Lương Dụng Văn Giang",
    "managingDept": "Ban Quản lý các KCN tỉnh Hưng Yên",
    "district": "Xã Lương Bằng, Xã Văn Giang",
    "totalInvestment": 4850,
    "disbursedAmount": 2180,
    "progress": 45,
    "status": "DANG_TRIEN_KHAI",
    "currentStage": "THI_CONG_XAY_DUNG",
    "startDate": "2024-03-01",
    "finishDate": "2028-06-30",
    "landArea": 198,
    "landClearanceProgress": 76,
    "landClearanceArea": "150.5 ha / 198 ha",
    "landClearanceNote": "Đã bàn giao 150.5 ha đất sạch; đang san lấp và thi công đường trục trung tâm KCN.",
    "bottlenecks": [
      "Vướng mắc di dời 145 ngôi mộ phân tán và bồi thường 38 hộ dân có đất ở tại Xã Lương Bằng"
    ],
    "unresolvedIssues": "Chậm tiến độ xây dựng khu nghĩa trang nhân dân tập trung để di dời mồ mả.",
    "milestones": [
      {
        "name": "Chủ trương đầu tư Thủ tướng Chính phủ",
        "date": "2023-10-15",
        "status": "HOAN_THANH"
      },
      {
        "name": "Khởi công hạ tầng kỹ thuật đợt 1",
        "date": "2024-03-01",
        "status": "HOAN_THANH"
      },
      {
        "name": "Đấu nối cấp điện 110kV và cấp nước sạch",
        "date": "2025-06-30",
        "status": "DANG_LAM"
      },
      {
        "name": "Hoàn thiện 100% hạ tầng thu hút nhà đầu tư thứ cấp",
        "date": "2028-06-30",
        "status": "CHUA_DEN"
      }
    ],
    "legalDocs": [
      "Quyết định số 1358/QĐ-TTg",
      "Giấy chứng nhận đăng ký đầu tư số 882910"
    ],
    "coordinates": [
      20.912,
      105.995
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "1358/QĐ-TTg",
      "policyDecisionDate": "2023-10-15",
      "currentStep": "Đang thi công san nền, trạm xử lý nước thải 10.000 m3/ngày và bồi thường GPMB giai đoạn 2",
      "procedureStatus": "HOAN_THANH",
      "procedureNotes": "Đã phê duyệt quy hoạch 1/2000, ĐTM của Bộ TN&MT và giấy phép xây dựng hạ tầng khung."
    },
    "landClearanceStage": {
      "totalArea": 198,
      "surveyedArea": 198,
      "surveyedPercent": 100,
      "handedOverArea": 150.5,
      "handedOverPercent": 76,
      "totalPlots": 2650,
      "surveyedPlots": 2650,
      "handedOverPlots": 2014,
      "landTypes": {
        "agriculturalLand": 165.2,
        "residentialLand": 18.5,
        "publicLand": 14.3
      },
      "compensationPlan": {
        "totalCompensationAmount": 920,
        "paidAmount": 699.2,
        "paidPercent": 76,
        "totalHouseholds": 1120,
        "paidHouseholds": 851,
        "unresolvedHouseholds": 269,
        "resettlementArrangement": "Khu tái định cư Xã Lương Bằng quy mô 8.5 ha đã hoàn thành san nền; đang bốc thăm giao đất cho 38 hộ."
      },
      "clearanceStatus": "DANG_THUC_HIEN",
      "clearanceNotes": "Còn 145 ngôi mộ tại khu gò đồng Xã Lương Bằng đang vận động các dòng họ di dời vào nghĩa trang tập trung trong mùa khô.",
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "198/198 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "198/198 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "851/1120 hộ (150.5 ha)",
          "percent": 76,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 699.2 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 45,
      "constructionPlanNotes": "Đang thi công tuyến đường trục chính rộng 42m kết nối ra đường liên tỉnh và lắp đặt cống hộp thoát nước.",
      "constructionStatus": "DUNG_TIEN_DO",
      "items": [
        {
          "id": "c28-1",
          "name": "Gói thầu HT-01: San nền và hệ thống giao thông trục chính rộng 42m KCN",
          "contractor": "Công ty Cổ phần Tập đoàn Geleximco",
          "plannedProgress": 60,
          "actualProgress": 60,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 1850,
          "disbursedCapital": 1110,
          "disbursementRate": 60,
          "note": "Đã thảm bê tông nhựa hạt trung 4.5km tuyến chính."
        },
        {
          "id": "c28-2",
          "name": "Gói thầu XLNT-02: Nhà máy xử lý nước thải tập trung KCN công suất 10.000 m3/ngày đêm",
          "contractor": "Công ty Cổ phần Nước và Môi trường Việt Nam (Viwaseen)",
          "plannedProgress": 40,
          "actualProgress": 40,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 680,
          "disbursedCapital": 272,
          "disbursementRate": 40,
          "note": "Đang đổ bê tông bể hiếu khí và bể lắng hóa lý."
        },
        {
          "id": "c28-3",
          "name": "Gói thầu ĐL-03: Trạm biến áp 110/22kV KCN Lương Dụng Văn Giang công suất 2x63MVA",
          "contractor": "Công ty CP Xây lắp Điện 1 (PC1)",
          "plannedProgress": 35,
          "actualProgress": 35,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 520,
          "disbursedCapital": 182,
          "disbursementRate": 35,
          "note": "Đang thi công móng máy biến áp T1."
        }
      ]
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Đúng tiến độ",
      "bottleneckLocation": "Xã Lương Bằng, Xã Văn Giang",
      "leadDepartment": "Ban Quản lý các KCN tỉnh Hưng Yên",
      "cooperatingDepartments": [
        "Sở Nông nghiệp và Môi trường",
        "Sở Xây dựng",
        "UBND Xã Văn Giang"
      ],
      "detailedDifficulties": "Nhà đầu tư tập trung nguồn lực tài chính lớn, phối hợp chặt chẽ với chính quyền địa phương giải tỏa mặt bằng.",
      "proposalsAndRecommendations": "Đề nghị UBND Xã Lương Bằng và Xã Văn Giang sớm hoàn thành thủ tục giao đất tái định cư và nghĩa trang nhân dân trong tháng 11/2026.",
      "expediteHistory": []
    },
    "evaluation": {
      "generalAssessment": "Khu công nghiệp Lương Dụng Văn Giang là động lực thu hút vốn FDI công nghệ cao sạch mới của tỉnh. Dự án triển khai đồng bộ, chuyên nghiệp.",
      "strengths": "Nhà đầu tư tiềm lực tài chính vững mạnh; cam kết thu hút các tập đoàn bán dẫn và điện tử thế hệ mới.",
      "drawbacks": "Tiến độ di dời mồ mả còn phụ thuộc vào phong tục tập quán cuối năm của nhân dân.",
      "direction": "Tập trung hoàn thành 100% GPMB giai đoạn 1 trong quý IV/2026 để bàn giao đất cho các nhà đầu tư thứ cấp vào quý I/2027.",
      "evaluatedBy": "Ban Quản lý các Khu công nghiệp tỉnh Hưng Yên",
      "evaluationDate": "15/10/2026"
    },
    "settlementStage": {
      "settlementProgress": 36,
      "totalContractValue": 4462,
      "totalAcceptedValue": 1861.1,
      "totalSettledValue": 0,
      "settlementStatus": "DANG_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-28-1",
          "contractNo": "HĐ-XL-01/DA-DN-08",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Công ty Cổ phần Tập đoàn Geleximco",
          "contractValue": 3152.5,
          "acceptedValue": 1418.6,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-28-2",
          "contractNo": "HĐ-TB-02/DA-DN-08",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 1067,
          "acceptedValue": 333.4,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-28-3",
          "contractNo": "HĐ-TV-03/DA-DN-08",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 242.5,
          "acceptedValue": 109.1,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    }
  },
  {
    "id": "proj-29",
    "code": "DA-DN-09",
    "name": "Dự án Khu đô thị Dream City Hưng Yên (Vinhomes Ocean Park 2 - Xã Nghĩa Trụ)",
    "sector": "XAY_DUNG_DAN_DUNG",
    "capitalSource": "NGOAI_NSNN",
    "investor": "Tập đoàn Vingroup",
    "managingDept": "Sở Xây dựng",
    "district": "Xã Nghĩa Trụ",
    "totalInvestment": 38000,
    "disbursedAmount": 34500,
    "progress": 92,
    "status": "DANG_TRIEN_KHAI",
    "currentStage": "THI_CONG_XAY_DUNG",
    "startDate": "2021-10-01",
    "finishDate": "2027-06-30",
    "landArea": 460,
    "landClearanceProgress": 100,
    "landClearanceArea": "460 ha / 460 ha",
    "landClearanceNote": "100% GPMB sạch.",
    "bottlenecks": [],
    "milestones": [
      {
        "name": "Khánh thành công viên sóng nhân tạo lớn nhất thế giới",
        "date": "2022-04-30",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Quyết định số 188/QĐ-UBND"
    ],
    "coordinates": [
      20.935,
      105.96
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "188/QĐ-UBND",
      "policyDecisionDate": "2021-03-10",
      "currentStep": "Bàn giao các phân khu biệt thự và hoàn thiện trung tâm thương mại Mega Mall",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 460,
      "surveyedArea": 460,
      "surveyedPercent": 100,
      "handedOverArea": 460,
      "handedOverPercent": 100,
      "totalPlots": 4500,
      "surveyedPlots": 4500,
      "handedOverPlots": 4500,
      "compensationPlan": {
        "totalCompensationAmount": 3800,
        "paidAmount": 3800,
        "paidPercent": 100,
        "totalHouseholds": 2900,
        "paidHouseholds": 2900,
        "unresolvedHouseholds": 0,
        "resettlementArrangement": "Hoàn tất."
      },
      "clearanceStatus": "HOAN_THANH",
      "clearanceNotes": "Hoàn tất.",
      "landTypes": {
        "agriculturalLand": 331.2,
        "residentialLand": 82.8,
        "publicLand": 46
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "460/460 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "460/460 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "2900/2900 hộ (460 ha)",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã chi trả 3800 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 92,
      "constructionPlanNotes": "Đang thi công hoàn thiện phân khu cuối cùng.",
      "items": [
        {
          "id": "c29-1",
          "name": "Khu biệt thự San Hô và Chà Là",
          "contractor": "Coteccons & Ricons",
          "plannedProgress": 92,
          "actualProgress": 92,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 38000,
          "disbursedCapital": 34960,
          "disbursementRate": 92
        }
      ],
      "constructionStatus": "DUNG_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Đúng tiến độ",
      "bottleneckLocation": "Thông suốt",
      "leadDepartment": "Tập đoàn Vingroup",
      "cooperatingDepartments": [
        "Sở Xây dựng",
        "UBND Xã Nghĩa Trụ"
      ],
      "detailedDifficulties": "Dự án thi công thần tốc, đạt tiến độ kỷ lục.",
      "proposalsAndRecommendations": "Hỗ trợ kết nối giao thông với cao tốc Hà Nội - Hải Phòng.",
      "expediteHistory": []
    },
    "unresolvedIssues": "Thi công thần tốc; cư dân về ở đông đúc",
    "capitalBreakdown": {
      "centralBudget": 0,
      "localBudget": 1900,
      "odaBudget": 0,
      "socialBudget": 36100
    },
    "settlementStage": {
      "settlementProgress": 74,
      "totalContractValue": 34960,
      "totalAcceptedValue": 31996,
      "totalSettledValue": 0,
      "settlementStatus": "DANG_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-29-1",
          "contractNo": "HĐ-XL-01/DA-DN-09",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Coteccons & Ricons",
          "contractValue": 24700,
          "acceptedValue": 22724,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-29-2",
          "contractNo": "HĐ-TB-02/DA-DN-09",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 8360,
          "acceptedValue": 7524,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-29-3",
          "contractNo": "HĐ-TV-03/DA-DN-09",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 1900,
          "acceptedValue": 1748,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Dự án được triển khai cơ bản bám sát kế hoạch tiến độ; công tác phối hợp giữa Chủ đầu tư và chính quyền địa phương diễn ra đồng bộ, hiệu quả.",
      "strengths": "Mặt bằng sạch bàn giao đúng mốc thời gian cam kết; nhà thầu tập trung tối đa nhân lực, máy móc thi công 3 ca liên tục, đảm bảo an toàn lao động và chất lượng công trình.",
      "drawbacks": "Thời tiết mưa bão cục bộ làm ảnh hưởng một phần đến công tác đào đắp nền, cần tiếp tục đẩy nhanh giải ngân vốn.",
      "direction": "Tiếp tục duy trì nhịp độ thi công; thực hiện nghiệm thu cuốn chiếu từng hạng mục để đẩy nhanh tỷ lệ giải ngân vốn năm 2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-30",
    "code": "DA-DN-10",
    "name": "Dự án Khu công nghiệp Thổ Hoàng (Xã Ân Thi)",
    "sector": "XAY_DUNG_DAN_DUNG",
    "capitalSource": "NGOAI_NSNN",
    "investor": "Công ty CP Đầu tư KCN Thổ Hoàng",
    "managingDept": "Ban Quản lý các KCN tỉnh Hưng Yên",
    "district": "Xã Ân Thi",
    "totalInvestment": 3150,
    "disbursedAmount": 620,
    "progress": 24,
    "status": "CHUAN_BI_DAU_TU",
    "currentStage": "THU_TUC_DAU_TU",
    "startDate": "2024-10-15",
    "finishDate": "2028-12-31",
    "landArea": 150,
    "landClearanceProgress": 25,
    "landClearanceArea": "37.5 ha / 150 ha",
    "landClearanceNote": "Đang đo đạc trích lục bản đồ địa chính.",
    "bottlenecks": [],
    "milestones": [
      {
        "name": "Chủ trương đầu tư",
        "date": "2024-10-15",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Quyết định số 215/QĐ-UBND"
    ],
    "coordinates": [
      20.805,
      106.13
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "215/QĐ-UBND",
      "policyDecisionDate": "2024-10-15",
      "currentStep": "Lập đồ án quy hoạch chi tiết xây dựng 1/2000 và Báo cáo ĐTM",
      "procedureStatus": "DANG_THUC_HIEN"
    },
    "landClearanceStage": {
      "totalArea": 150,
      "surveyedArea": 150,
      "surveyedPercent": 100,
      "handedOverArea": 37.5,
      "handedOverPercent": 25,
      "totalPlots": 1600,
      "surveyedPlots": 1600,
      "handedOverPlots": 400,
      "compensationPlan": {
        "totalCompensationAmount": 750,
        "paidAmount": 180,
        "paidPercent": 24,
        "totalHouseholds": 550,
        "paidHouseholds": 140,
        "unresolvedHouseholds": 410,
        "resettlementArrangement": "Khu tái định cư đang khảo sát."
      },
      "clearanceStatus": "DANG_THUC_HIEN",
      "clearanceNotes": "Đang kiểm đếm đợt 1.",
      "landTypes": {
        "agriculturalLand": 108,
        "residentialLand": 27,
        "publicLand": 15
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "150/150 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "150/150 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "138/550 hộ (37.5 ha)",
          "percent": 25,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 180 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 0,
      "constructionPlanNotes": "Chưa thi công.",
      "items": [],
      "constructionStatus": "CHUA_KHOI_CONG"
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Đúng tiến độ",
      "bottleneckLocation": "Đúng tiến độ",
      "leadDepartment": "Ban Quản lý các KCN tỉnh Hưng Yên",
      "cooperatingDepartments": [
        "Sở Xây dựng",
        "UBND Xã Ân Thi"
      ],
      "detailedDifficulties": "Thủ tục đầu tư diễn ra bình thường.",
      "proposalsAndRecommendations": "Đẩy nhanh thẩm định quy hoạch phân khu.",
      "expediteHistory": []
    },
    "unresolvedIssues": "Đang lập quy hoạch chi tiết 1/2000",
    "capitalBreakdown": {
      "centralBudget": 0,
      "localBudget": 157.5,
      "odaBudget": 0,
      "socialBudget": 2992.5
    },
    "settlementStage": {
      "settlementProgress": 10,
      "totalContractValue": 2898,
      "totalAcceptedValue": 563.9,
      "totalSettledValue": 0,
      "settlementStatus": "CHUA_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-30-1",
          "contractNo": "HĐ-XL-01/DA-DN-10",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Tổng công ty Xây dựng số 1 (CC1)",
          "contractValue": 2047.5,
          "acceptedValue": 491.4,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-30-2",
          "contractNo": "HĐ-TB-02/DA-DN-10",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 693,
          "acceptedValue": 34.7,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-30-3",
          "contractNo": "HĐ-TV-03/DA-DN-10",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 157.5,
          "acceptedValue": 37.8,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Dự án được triển khai cơ bản bám sát kế hoạch tiến độ; công tác phối hợp giữa Chủ đầu tư và chính quyền địa phương diễn ra đồng bộ, hiệu quả.",
      "strengths": "Mặt bằng sạch bàn giao đúng mốc thời gian cam kết; nhà thầu tập trung tối đa nhân lực, máy móc thi công 3 ca liên tục, đảm bảo an toàn lao động và chất lượng công trình.",
      "drawbacks": "Thời tiết mưa bão cục bộ làm ảnh hưởng một phần đến công tác đào đắp nền, cần tiếp tục đẩy nhanh giải ngân vốn.",
      "direction": "Tiếp tục duy trì nhịp độ thi công; thực hiện nghiệm thu cuốn chiếu từng hạng mục để đẩy nhanh tỷ lệ giải ngân vốn năm 2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-31",
    "code": "DA-DN-11",
    "name": "Dự án Tổ hợp Nhà máy sản xuất ô tô điện và pin lithium Hưng Yên",
    "sector": "XAY_DUNG_DAN_DUNG",
    "capitalSource": "NGOAI_NSNN",
    "investor": "Tập đoàn Geleximco & Omoda Jaecoo (Chery Auto)",
    "managingDept": "Sở Công Thương",
    "district": "Xã Tiền Hải",
    "totalInvestment": 18500,
    "disbursedAmount": 4200,
    "progress": 32,
    "status": "DANG_TRIEN_KHAI",
    "currentStage": "THI_CONG_XAY_DUNG",
    "startDate": "2024-04-18",
    "finishDate": "2028-10-30",
    "landArea": 120,
    "landClearanceProgress": 88,
    "landClearanceArea": "105.6 ha / 120 ha",
    "landClearanceNote": "Đã bàn giao cơ bản mặt bằng sạch giai đoạn 1.",
    "bottlenecks": [],
    "milestones": [
      {
        "name": "Khởi công san nền nhà xưởng dập thân vỏ",
        "date": "2024-04-18",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Hợp đồng liên doanh hợp tác đầu tư quốc tế"
    ],
    "coordinates": [
      20.58,
      106.32
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "99/GCN-ĐT",
      "policyDecisionDate": "2024-01-15",
      "currentStep": "Thi công móng cọc các phân xưởng hàn, sơn và lắp ráp động cơ điện",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 120,
      "surveyedArea": 120,
      "surveyedPercent": 100,
      "handedOverArea": 105.6,
      "handedOverPercent": 88,
      "totalPlots": 1100,
      "surveyedPlots": 1100,
      "handedOverPlots": 968,
      "compensationPlan": {
        "totalCompensationAmount": 890,
        "paidAmount": 790,
        "paidPercent": 88.7,
        "totalHouseholds": 420,
        "paidHouseholds": 380,
        "unresolvedHouseholds": 40,
        "resettlementArrangement": "Khu tái định cư Xã Tiền Hải đã hoàn thành hạ tầng."
      },
      "clearanceStatus": "DANG_THUC_HIEN",
      "clearanceNotes": "Còn 14.4ha đang hoàn tất chi trả đợt cuối.",
      "landTypes": {
        "agriculturalLand": 86.4,
        "residentialLand": 21.6,
        "publicLand": 12
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "120/120 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "120/120 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "370/420 hộ (105.6 ha)",
          "percent": 88,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 790 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 32,
      "constructionPlanNotes": "Đang ép cọc ly tâm móng nhà xưởng sơn tĩnh điện.",
      "items": [
        {
          "id": "c31-1",
          "name": "Xây dựng phân xưởng dập thân xe",
          "contractor": "Tổng thầu Hyundai E&C",
          "plannedProgress": 30,
          "actualProgress": 32,
          "status": "DUNG_TIEN_DO",
          "allocatedCapital": 18500,
          "disbursedCapital": 5920,
          "disbursementRate": 32
        }
      ],
      "constructionStatus": "DUNG_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Đúng tiến độ",
      "bottleneckLocation": "Đúng tiến độ",
      "leadDepartment": "Sở Công Thương",
      "cooperatingDepartments": [
        "Ban Quản lý các KCN tỉnh Hưng Yên",
        "UBND Xã Tiền Hải",
        "Sở Xây dựng"
      ],
      "detailedDifficulties": "Dự án chiến lược được tỉnh hỗ trợ tối đa.",
      "proposalsAndRecommendations": "Đẩy nhanh thi công trạm biến áp 110kV chuyên dùng cấp điện cho nhà máy.",
      "expediteHistory": []
    },
    "unresolvedIssues": "Đang ép cọc nhà xưởng giai đoạn 1; đúng tiến độ cam kết",
    "capitalBreakdown": {
      "centralBudget": 0,
      "localBudget": 925,
      "odaBudget": 0,
      "socialBudget": 17575
    },
    "settlementStage": {
      "settlementProgress": 26,
      "totalContractValue": 17020,
      "totalAcceptedValue": 4754.5,
      "totalSettledValue": 0,
      "settlementStatus": "DANG_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-31-1",
          "contractNo": "HĐ-XL-01/DA-DN-11",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Tổng thầu Hyundai E&C",
          "contractValue": 12025,
          "acceptedValue": 3848,
          "settledValue": 0,
          "settlementStatus": "DANG_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-31-2",
          "contractNo": "HĐ-TB-02/DA-DN-11",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 4070,
          "acceptedValue": 610.5,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-31-3",
          "contractNo": "HĐ-TV-03/DA-DN-11",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 925,
          "acceptedValue": 296,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Dự án được triển khai cơ bản bám sát kế hoạch tiến độ; công tác phối hợp giữa Chủ đầu tư và chính quyền địa phương diễn ra đồng bộ, hiệu quả.",
      "strengths": "Mặt bằng sạch bàn giao đúng mốc thời gian cam kết; nhà thầu tập trung tối đa nhân lực, máy móc thi công 3 ca liên tục, đảm bảo an toàn lao động và chất lượng công trình.",
      "drawbacks": "Thời tiết mưa bão cục bộ làm ảnh hưởng một phần đến công tác đào đắp nền, cần tiếp tục đẩy nhanh giải ngân vốn.",
      "direction": "Tiếp tục duy trì nhịp độ thi công; thực hiện nghiệm thu cuốn chiếu từng hạng mục để đẩy nhanh tỷ lệ giải ngân vốn năm 2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-32",
    "code": "DA-DN-12",
    "name": "Dự án Trung tâm logistics quốc tế và kho lạnh thông minh Hưng Yên",
    "sector": "XAY_DUNG_DAN_DUNG",
    "capitalSource": "NGOAI_NSNN",
    "investor": "Tập đoàn CJ Logistics (Hàn Quốc)",
    "managingDept": "Sở Công Thương",
    "district": "Xã Hoàn Long",
    "totalInvestment": 2150,
    "disbursedAmount": 2150,
    "progress": 100,
    "status": "HOAN_THANH",
    "currentStage": "HOAN_THANH",
    "startDate": "2023-01-10",
    "finishDate": "2025-08-30",
    "landArea": 28,
    "landClearanceProgress": 100,
    "landClearanceArea": "28 ha / 28 ha",
    "landClearanceNote": "100% hoàn thành.",
    "bottlenecks": [],
    "milestones": [
      {
        "name": "Khánh thành kho lạnh thông minh tự động",
        "date": "2025-08-30",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Giấy chứng nhận đăng ký đầu tư"
    ],
    "coordinates": [
      20.925,
      105.985
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "77/GCN-ĐT",
      "policyDecisionDate": "2022-10-20",
      "currentStep": "Đã hoàn thành toàn bộ công trình, đi vào vận hành cung ứng dịch vụ chuỗi cung ứng lạnh",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 28,
      "surveyedArea": 28,
      "surveyedPercent": 100,
      "handedOverArea": 28,
      "handedOverPercent": 100,
      "totalPlots": 220,
      "surveyedPlots": 220,
      "handedOverPlots": 220,
      "compensationPlan": {
        "totalCompensationAmount": 160,
        "paidAmount": 160,
        "paidPercent": 100,
        "totalHouseholds": 110,
        "paidHouseholds": 110,
        "unresolvedHouseholds": 0,
        "resettlementArrangement": "Hoàn tất."
      },
      "clearanceStatus": "HOAN_THANH",
      "clearanceNotes": "Hoàn tất.",
      "landTypes": {
        "agriculturalLand": 20.2,
        "residentialLand": 5,
        "publicLand": 2.8
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "28/28 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "28/28 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "110/110 hộ (28 ha)",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã chi trả 160 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 100,
      "constructionPlanNotes": "Đã đi vào hoạt động 100% công suất.",
      "items": [
        {
          "id": "c32-1",
          "name": "Kho lạnh ASRS tự động hóa",
          "contractor": "Công ty XD Posco",
          "plannedProgress": 100,
          "actualProgress": 100,
          "status": "HOAN_THANH",
          "allocatedCapital": 2150,
          "disbursedCapital": 2150,
          "disbursementRate": 100
        }
      ],
      "constructionStatus": "HOAN_THANH"
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Hoàn thành",
      "bottleneckLocation": "Đã vận hành",
      "leadDepartment": "Sở Công Thương",
      "cooperatingDepartments": [
        "UBND Xã Hoàn Long"
      ],
      "detailedDifficulties": "Hoạt động logistics rất hiệu quả.",
      "proposalsAndRecommendations": "Tiếp tục tạo thuận lợi về kiểm dịch hàng nông sản tươi sống.",
      "expediteHistory": []
    },
    "unresolvedIssues": "Đã hoàn thành bàn giao; vận hành kho lạnh thông minh xuất sắc",
    "capitalBreakdown": {
      "centralBudget": 0,
      "localBudget": 107.5,
      "odaBudget": 0,
      "socialBudget": 2042.5
    },
    "settlementStage": {
      "settlementProgress": 100,
      "totalContractValue": 1978,
      "totalAcceptedValue": 1978,
      "totalSettledValue": 1978,
      "settlementStatus": "HOAN_THANH",
      "items": [
        {
          "id": "cnt-proj-32-1",
          "contractNo": "HĐ-XL-01/DA-DN-12",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Công ty XD Posco",
          "contractValue": 1397.5,
          "acceptedValue": 1397.5,
          "settledValue": 1397.5,
          "settlementStatus": "DA_QUYET_TOAN",
          "notes": "Đã được Sở Tài chính thẩm tra và phê duyệt quyết toán vốn đầu tư."
        },
        {
          "id": "cnt-proj-32-2",
          "contractNo": "HĐ-TB-02/DA-DN-12",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 473,
          "acceptedValue": 473,
          "settledValue": 473,
          "settlementStatus": "DA_QUYET_TOAN",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-32-3",
          "contractNo": "HĐ-TV-03/DA-DN-12",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 107.5,
          "acceptedValue": 107.5,
          "settledValue": 107.5,
          "settlementStatus": "DA_QUYET_TOAN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Công trình đã hoàn thành, nghiệm thu đưa vào khai thác sử dụng và quyết toán 100% theo quy định."
    },
    "evaluation": {
      "generalAssessment": "Dự án được triển khai cơ bản bám sát kế hoạch tiến độ; công tác phối hợp giữa Chủ đầu tư và chính quyền địa phương diễn ra đồng bộ, hiệu quả.",
      "strengths": "Mặt bằng sạch bàn giao đúng mốc thời gian cam kết; nhà thầu tập trung tối đa nhân lực, máy móc thi công 3 ca liên tục, đảm bảo an toàn lao động và chất lượng công trình.",
      "drawbacks": "Thời tiết mưa bão cục bộ làm ảnh hưởng một phần đến công tác đào đắp nền, cần tiếp tục đẩy nhanh giải ngân vốn.",
      "direction": "Tiếp tục duy trì nhịp độ thi công; thực hiện nghiệm thu cuốn chiếu từng hạng mục để đẩy nhanh tỷ lệ giải ngân vốn năm 2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-33",
    "code": "DA-DN-13",
    "name": "Dự án Khu đô thị công viên sinh thái thể thao Phường Đường Hào",
    "sector": "XAY_DUNG_DAN_DUNG",
    "capitalSource": "NGOAI_NSNN",
    "investor": "Công ty Cổ phần Tập đoàn MIK Group",
    "managingDept": "Sở Xây dựng",
    "district": "Phường Đường Hào, Phường Thượng Hồng",
    "totalInvestment": 4200,
    "disbursedAmount": 1450,
    "progress": 40,
    "status": "CHAM_TIEN_DO",
    "currentStage": "GIAI_PHONG_MAT_BANG",
    "startDate": "2024-02-01",
    "finishDate": "2028-06-30",
    "landArea": 68,
    "landClearanceProgress": 58,
    "landClearanceArea": "39.4 ha / 68 ha",
    "landClearanceNote": "Vướng 48 hộ dân mặt đường quốc lộ chưa đồng thuận bàn giao mặt bằng.",
    "bottlenecks": [
      "Khiếu nại về bảng giá đất bồi thường giáp mặt đường",
      "Chậm giao đất tái định cư tại Phường Đường Hào"
    ],
    "milestones": [
      {
        "name": "Khởi công san lấp",
        "date": "2024-06-15",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Quyết định số 312/QĐ-UBND"
    ],
    "coordinates": [
      20.915,
      106.07
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "312/QĐ-UBND",
      "policyDecisionDate": "2023-11-20",
      "currentStep": "Bồi thường GPMB diện tích đất ở mặt tiền và thi công hồ điều hòa",
      "procedureStatus": "HOAN_THANH"
    },
    "landClearanceStage": {
      "totalArea": 68,
      "surveyedArea": 68,
      "surveyedPercent": 100,
      "handedOverArea": 39.4,
      "handedOverPercent": 58,
      "totalPlots": 780,
      "surveyedPlots": 780,
      "handedOverPlots": 452,
      "compensationPlan": {
        "totalCompensationAmount": 620,
        "paidAmount": 360,
        "paidPercent": 58,
        "totalHouseholds": 320,
        "paidHouseholds": 272,
        "unresolvedHouseholds": 48,
        "resettlementArrangement": "Khu tái định cư Phường Đường Hào đang thi công cống thoát nước."
      },
      "clearanceStatus": "CHAM_TIEN_DO",
      "clearanceNotes": "48 hộ mặt đường chưa bàn giao mặt bằng.",
      "landTypes": {
        "agriculturalLand": 49,
        "residentialLand": 12.2,
        "publicLand": 6.8
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "68/68 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "47.6/68 ha",
          "percent": 70,
          "status": "VUONG_MAC",
          "note": "Vướng mắc một số thửa đất chưa đồng thuận đơn giá đất ở."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "186/320 hộ (39.4 ha)",
          "percent": 58,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 360 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Đã bảo vệ thi công 3/5 vị trí",
          "percent": 60,
          "status": "DANG_THUC_HIEN",
          "note": "Đang hoàn thiện hồ sơ cưỡng chế thu hồi đất theo đúng quy định pháp luật."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 35,
      "constructionPlanNotes": "Đang đào hồ công viên sinh thái.",
      "items": [],
      "constructionStatus": "DUNG_TIEN_DO"
    },
    "expediteInfo": {
      "isDelayedOrRisk": true,
      "riskLevel": "CHAM_TIEN_DO",
      "delayedStage": "GIAI_PHONG_MAT_BANG",
      "delayedStageLabel": "Bồi thường đất ở mặt tiền",
      "bottleneckLocation": "Đoạn 48 hộ dân mặt đường trục tại Phường Đường Hào",
      "leadDepartment": "UBND Phường Đường Hào",
      "cooperatingDepartments": [
        "Sở Nông nghiệp và Môi trường",
        "Sở Tài chính",
        "Sở Xây dựng",
        "MIK Group"
      ],
      "detailedDifficulties": "48 hộ dân mặt đường yêu cầu bố trí tái định cư tại chỗ và nâng giá bồi thường đất kinh doanh; tiến độ hạ tầng tái định cư bị chậm 35 ngày.",
      "proposalsAndRecommendations": "Đề nghị UBND Phường Đường Hào khẩn trương hoàn thành hạ tầng tái định cư trong tháng 11/2026; tổ chức đối thoại trực tiếp công khai chính sách bồi thường.",
      "expediteHistory": [
        {
          "id": "exp-33-1",
          "date": "2026-09-16",
          "action": "Công văn số 355/UBND-KT",
          "signer": "Phó Chủ tịch UBND tỉnh",
          "content": "Đôn đốc UBND Phường Đường Hào tháo gỡ điểm nghẽn mặt tiền.",
          "feedbackDeadline": "2026-11-15"
        }
      ]
    },
    "unresolvedIssues": "Vướng 48 hộ dân mặt đường tại Phường Đường Hào chưa bàn giao mặt bằng; chậm hạ tầng tái định cư.",
    "capitalBreakdown": {
      "centralBudget": 0,
      "localBudget": 210,
      "odaBudget": 0,
      "socialBudget": 3990
    },
    "settlementStage": {
      "settlementProgress": 10,
      "totalContractValue": 3864,
      "totalAcceptedValue": 1407,
      "totalSettledValue": 0,
      "settlementStatus": "CHUA_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-33-1",
          "contractNo": "HĐ-XL-01/DA-DN-13",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Tổng công ty Xây dựng số 1 (CC1)",
          "contractValue": 2730,
          "acceptedValue": 1092,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-33-2",
          "contractNo": "HĐ-TB-02/DA-DN-13",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 924,
          "acceptedValue": 231,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-33-3",
          "contractNo": "HĐ-TV-03/DA-DN-13",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 210,
          "acceptedValue": 84,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Tiến độ thực hiện dự án bị chậm so với kế hoạch ban đầu do vướng mắc kéo dài trong công tác GPMB và hoàn thiện thủ tục. Cần sự vào cuộc quyết liệt của các cấp ngành.",
      "strengths": "Chủ đầu tư đã chủ động huy động nguồn vốn; đã hoàn thành phê duyệt thiết kế bản vẽ thi công và các thủ tục pháp lý cơ bản.",
      "drawbacks": "48 hộ dân mặt đường yêu cầu bố trí tái định cư tại chỗ và nâng giá bồi thường đất kinh doanh; tiến độ hạ tầng tái định cư bị chậm 35 ngày.",
      "direction": "Đề nghị UBND Phường Đường Hào khẩn trương hoàn thành hạ tầng tái định cư trong tháng 11/2026; tổ chức đối thoại trực tiếp công khai chính sách bồi thường.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  },
  {
    "id": "proj-34",
    "code": "DA-DN-14",
    "name": "Dự án Khu nông nghiệp công nghệ cao và nhà kính thông minh Xã Ân Thi",
    "sector": "NONG_NGHIEP",
    "capitalSource": "NGOAI_NSNN",
    "investor": "Công ty CP Nông nghiệp Công nghệ cao VinEco",
    "managingDept": "Sở Nông nghiệp và Môi trường",
    "district": "Xã Ân Thi",
    "totalInvestment": 920,
    "disbursedAmount": 310,
    "progress": 30,
    "status": "CHUAN_BI_DAU_TU",
    "currentStage": "THU_TUC_DAU_TU",
    "startDate": "2024-09-01",
    "finishDate": "2027-12-31",
    "landArea": 42,
    "landClearanceProgress": 32,
    "landClearanceArea": "13.4 ha / 42 ha",
    "landClearanceNote": "Đang thỏa thuận gom đất nông nghiệp của các hộ.",
    "bottlenecks": [],
    "milestones": [
      {
        "name": "Chủ trương đầu tư",
        "date": "2024-09-01",
        "status": "HOAN_THANH"
      }
    ],
    "legalDocs": [
      "Quyết định số 208/QĐ-UBND"
    ],
    "coordinates": [
      20.825,
      106.135
    ],
    "procedureStage": {
      "hasApprovedPolicy": true,
      "policyDecisionNo": "208/QĐ-UBND",
      "policyDecisionDate": "2024-09-01",
      "currentStep": "Thẩm định thỏa thuận thuê đất và phương án ứng dụng công nghệ tưới nhỏ giọt Isarel",
      "procedureStatus": "DANG_THUC_HIEN"
    },
    "landClearanceStage": {
      "totalArea": 42,
      "surveyedArea": 42,
      "surveyedPercent": 100,
      "handedOverArea": 13.4,
      "handedOverPercent": 32,
      "totalPlots": 380,
      "surveyedPlots": 380,
      "handedOverPlots": 121,
      "compensationPlan": {
        "totalCompensationAmount": 130,
        "paidAmount": 42,
        "paidPercent": 32.3,
        "totalHouseholds": 220,
        "paidHouseholds": 85,
        "unresolvedHouseholds": 135,
        "resettlementArrangement": "Không có tái định cư."
      },
      "clearanceStatus": "DANG_THUC_HIEN",
      "clearanceNotes": "Doanh nghiệp tự thỏa thuận nhận chuyển nhượng.",
      "landTypes": {
        "agriculturalLand": 30.2,
        "residentialLand": 7.6,
        "publicLand": 4.2
      },
      "steps": [
        {
          "stepOrder": 1,
          "name": "Bước 1: Kiểm đếm, xác định nguồn gốc đất",
          "completedQuantity": "42/42 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã hoàn thành xác định nguồn gốc 100% diện tích đất thu hồi."
        },
        {
          "stepOrder": 2,
          "name": "Bước 2: Lập phương án bồi thường hỗ trợ",
          "completedQuantity": "42/42 ha",
          "percent": 100,
          "status": "HOAN_THANH",
          "note": "Đã niêm yết công khai lấy ý kiến nhân dân."
        },
        {
          "stepOrder": 3,
          "name": "Bước 3: Bước chi trả tiền bồi thường, hỗ trợ",
          "completedQuantity": "70/220 hộ (13.4 ha)",
          "percent": 32,
          "status": "DANG_THUC_HIEN",
          "note": "Đã chi trả 42 tỷ VNĐ cho các hộ gia đình."
        },
        {
          "stepOrder": 4,
          "name": "Bước 4: Cưỡng chế thu hồi đất (nếu có)",
          "completedQuantity": "Không phát sinh cưỡng chế (vận động đồng thuận)",
          "percent": 100,
          "status": "KHONG_AP_DUNG",
          "note": "Ưu tiên vận động, tuyên truyền, không cần cưỡng chế."
        }
      ]
    },
    "constructionStage": {
      "constructionProgress": 0,
      "constructionPlanNotes": "Chưa thi công.",
      "items": [],
      "constructionStatus": "CHUA_KHOI_CONG"
    },
    "expediteInfo": {
      "isDelayedOrRisk": false,
      "riskLevel": "BINH_THUONG",
      "delayedStage": "KHONG_CHAM",
      "delayedStageLabel": "Đúng tiến độ",
      "bottleneckLocation": "Đúng tiến độ",
      "leadDepartment": "Sở Nông nghiệp và Môi trường",
      "cooperatingDepartments": [
        "UBND Xã Ân Thi"
      ],
      "detailedDifficulties": "Mô hình tích tụ ruộng đất tự nguyện tiến hành suôn sẻ.",
      "proposalsAndRecommendations": "Hỗ trợ doanh nghiệp hoàn thiện hồ sơ cấp Giấy chứng nhận quyền sử dụng đất.",
      "expediteHistory": []
    },
    "unresolvedIssues": "Thủ tục thuê đất nông nghiệp công nghệ cao đang thực hiện đúng tiến độ",
    "capitalBreakdown": {
      "centralBudget": 0,
      "localBudget": 46,
      "odaBudget": 0,
      "socialBudget": 874
    },
    "settlementStage": {
      "settlementProgress": 10,
      "totalContractValue": 846.4,
      "totalAcceptedValue": 218.5,
      "totalSettledValue": 0,
      "settlementStatus": "CHUA_THUC_HIEN",
      "items": [
        {
          "id": "cnt-proj-34-1",
          "contractNo": "HĐ-XL-01/DA-DN-14",
          "packageName": "Gói thầu XL-01: Thi công xây lắp công trình chính và hạ tầng kỹ thuật",
          "contractor": "Tổng công ty Xây dựng số 1 (CC1)",
          "contractValue": 598,
          "acceptedValue": 179.4,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đang nghiệm thu thanh toán theo từng đợt khối lượng hoàn thành."
        },
        {
          "id": "cnt-proj-34-2",
          "contractNo": "HĐ-TB-02/DA-DN-14",
          "packageName": "Gói thầu TB-02: Cung cấp, lắp đặt thiết bị công nghệ và hệ thống PCCC",
          "contractor": "Công ty Cổ phần Cơ điện và Thiết bị Hưng Yên",
          "contractValue": 202.4,
          "acceptedValue": 25.3,
          "settledValue": 0,
          "settlementStatus": "CHUA_NGHIEM_THU",
          "notes": "Đạt tiêu chuẩn kiểm định nghiệm thu PCCC và an toàn kỹ thuật."
        },
        {
          "id": "cnt-proj-34-3",
          "contractNo": "HĐ-TV-03/DA-DN-14",
          "packageName": "Gói thầu TV-03: Tư vấn giám sát thi công và kiểm định chất lượng công trình",
          "contractor": "Viện Khoa học Công nghệ Xây dựng (IBST)",
          "contractValue": 46,
          "acceptedValue": 13.8,
          "settledValue": 0,
          "settlementStatus": "DANG_THUC_HIEN",
          "notes": "Giám sát nhật ký thi công hiện trường chặt chẽ theo tiêu chuẩn."
        }
      ],
      "settlementNotes": "Đang kiểm tra hồ sơ hoàn công từng đợt để chuẩn bị quyết toán tổng thể dự án."
    },
    "evaluation": {
      "generalAssessment": "Dự án được triển khai cơ bản bám sát kế hoạch tiến độ; công tác phối hợp giữa Chủ đầu tư và chính quyền địa phương diễn ra đồng bộ, hiệu quả.",
      "strengths": "Mặt bằng sạch bàn giao đúng mốc thời gian cam kết; nhà thầu tập trung tối đa nhân lực, máy móc thi công 3 ca liên tục, đảm bảo an toàn lao động và chất lượng công trình.",
      "drawbacks": "Thời tiết mưa bão cục bộ làm ảnh hưởng một phần đến công tác đào đắp nền, cần tiếp tục đẩy nhanh giải ngân vốn.",
      "direction": "Tiếp tục duy trì nhịp độ thi công; thực hiện nghiệm thu cuốn chiếu từng hạng mục để đẩy nhanh tỷ lệ giải ngân vốn năm 2026.",
      "evaluatedBy": "Tổ công tác đôn đốc, chỉ đạo dự án trọng điểm UBND tỉnh Hưng Yên",
      "evaluationDate": "16/10/2026"
    }
  }
];
