---
title: Azure Data Lake Gen2 계정 추가
description: Azure의 계층형 네임스페이스 스토리지를 사용해 데이터 파일을 가져오고 내보낼 수 있도록 PlaidCloud에 Azure Data Lake Storage Gen2 계정을 추가합니다.
sidebar:
  order: 6
editUrl: https://github.com/PlaidCloud/plaidcloud-docs/edit/main/src/content/docs/guides/documents/adding-accounts/add-azure-data-lake-gen2-account.md
---

## Azure Data Lake Gen2 설정

Azure Data Lake Storage Gen2는 계층형 네임스페이스를 사용하도록 설정한 Azure Blob Storage를 기반으로 합니다. 다음 단계는 Azure 포털에서 완료해야 합니다.

1. [Azure 포털](https://portal.azure.com)에 로그인합니다
2. **Storage accounts**로 이동하여 **Hierarchical namespace**가 사용하도록 설정된 스토리지 계정을 선택하거나 새로 만듭니다
3. 왼쪽 사이드바의 **Security + networking** 아래에서 **Access keys**를 선택합니다
4. **Storage account name**과 **Key** 값 중 하나를 복사합니다. 아래 PlaidCloud Document 설정에 사용할 수 있도록 둘 다 저장합니다.
5. **Data storage** 아래의 **Containers**로 이동하여 파일 시스템(컨테이너)이 아직 없으면 만듭니다. 파일 시스템 이름을 기록해 둡니다.

이제 PlaidCloud Document에 Azure Data Lake Gen2 계정을 추가하는 데 필요한 모든 것을 갖추었습니다.


## PlaidCloud Document 설정

1. PlaidCloud에 로그인합니다
2. 새 문서 계정을 둘 워크스페이스를 선택합니다
3. `Document > Manage`로 이동합니다
4. **새 계정** 버튼을 선택합니다
5. 서비스 유형으로 `Azure Data Lake Gen2`를 선택합니다
6. 이름과 설명을 입력합니다
7. **시작 경로** 필드에 파일 시스템 이름과 선택 사항인 경로 접두사를 입력합니다(예: `my-filesystem/data`). 첫 번째 경로 세그먼트가 파일 시스템 이름입니다.
8. 사용 목적에 맞는 **보안 모델**을 선택합니다. 잘 모르겠으면 `Private`로 둡니다.
9. **Storage account name**을 인증 자격 증명 아래의 계정 이름 필드에 붙여넣습니다
10. **Key**를 인증 자격 증명 아래의 계정 키 필드에 붙여넣습니다
11. 저장 버튼을 선택하면 새 문서 계정이 활성화됩니다

## 이 계정에서 가능한 작업

가져오기, 내보내기 및 문서 단계에서 계정의 파일을 읽고 쓸 수 있습니다. 컴퓨터에 있는 파일을 **찾아보기**에서 이 계정으로 업로드하는 것은 아직 지원되지 않습니다.
