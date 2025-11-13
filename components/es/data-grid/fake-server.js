import alasql from 'alasql';
const allFeatureStubData2 = {
  pageSize: 7,
  results: [{
    id: 'CMRVMLFVHDVHU0',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'MHXUWVPLDTKTU1',
    deliveryMethod: 'Web',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'CPRIASGPWCOVM2',
    deliveryMethod: 'Web',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'MWKOWSQRXXMGX3',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'LJAEHPNNRGJLY4',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'RQYBSSNNXGXHF5',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'UTHJBWBWHJMUF6',
    deliveryMethod: 'RTMP',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'HSGLFUNAPKSLM7',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'NPTFVJXPQDCTU8',
    deliveryMethod: 'RTMP',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'PGNMOCVBDDREE9',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'EWNAKIMOUMYB10',
    deliveryMethod: 'Web',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'LVGMOPILXCTH11',
    deliveryMethod: 'RTMP',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'JCBQGYNFCSPV12',
    deliveryMethod: 'RTMP',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'FSTBJUTOSSTB13',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'URLRKIXBOESI14',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'OCYYWTLNYIFT15',
    deliveryMethod: 'Web',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'VFFKUUKRPFQC16',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'TWKJMOGTGTEW17',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'RNBGOVICBVTG18',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'KAQLKJIJISRO19',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'WEPWTMXXEWNJ20',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'GFIAIRVXXIPQ21',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'GPJXMACNEUFQ22',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'FIQTTMAUIQJB23',
    deliveryMethod: 'Web',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'DGIOUGXEYKSV24',
    deliveryMethod: 'Web',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'WJQLNHXTGOJU25',
    deliveryMethod: 'Web',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'HXKSRSVBPAXU26',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'LGGLJXYRSJNF27',
    deliveryMethod: 'Web',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'QFCJEAFWVCUF28',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'LTMJGWHPNAVI29',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'SLPDBIECLYFY30',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'RWOSVQUNPKBC31',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'SDKMWLUBJMEI32',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'IUUDRAFVIBHL33',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'IUOUJWFPGMOQ34',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'FQMOELLGMBUB35',
    deliveryMethod: 'Web',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'QNFKPNEQDHNG36',
    deliveryMethod: 'Web',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'EBFCPXRJQKLJ37',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'IHMQLNMLJKBX38',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'ULMNVQAEULMQ39',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'CAIDISYXFORM40',
    deliveryMethod: 'RTMP',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'JDIWDOUWMFNI41',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'HFSVDXDWHIXY42',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'MHDIWLNJUEKH43',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'ULLOWMTQVTHN44',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'LIKTDCCSLKSQ45',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'HPTIKWJCUXKQ46',
    deliveryMethod: 'RTMP',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'QNSXSKWLPULQ47',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'GGGJTUMPNXHQ48',
    deliveryMethod: 'RTMP',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'HHEJBISFKSXT49',
    deliveryMethod: 'RTMP',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'QCVOYOEQDRDQ50',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'LPKNWSVAQKBO51',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'FPJCERJKQJYJ52',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'STHSWDHKVTQM53',
    deliveryMethod: 'RTMP',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'BKASCRBKFWOO54',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'WXXCXKPDQFNW55',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'FSKPXFYLAJAS56',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'CIRTXERTVJCC57',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'JBYKRGXASHRI58',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'GAIKSFRPGKGA59',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'XKXIAQKCDTEP60',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'EDERQONFTUVY61',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'PNLDPYHIBTKI62',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'TQQOUYGMBUJX63',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'HJXHUFQXEENC64',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'QQVDWFRGUYIH65',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'NRRXVDCSNNOD66',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'CHQHEGQVHGKP67',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'JKKMKSUATDTQ68',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'HVNIQALNXIEH69',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'E2JXRO77FTEJ4P',
    deliveryMethod: 'Web',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'HMUYSBNESBFB71',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'FMXRUONMRVQK72',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'XIKGUOKFAXDQ73',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'WAVKBSMPUXSF74',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'OTWYLHLCLISH75',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'KITPPUUMEOOX76',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'OXMOVYGNJJLC77',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'VTOWDFBLDJMK78',
    deliveryMethod: 'Web',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'ERKFFCBDOMJP79',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'XLOWCQQFJJHM80',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'TODJFODEBMMQ81',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'ROKJDIRFLKCR82',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'LBILFPOIWFQN83',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'OXHFSLVPRWPF84',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'QOLHOKFPLRJB85',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'XEWIDSGMPMEK86',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'WIMHNFROMGCX87',
    deliveryMethod: 'Web',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'GKPBEKFSSGVD88',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'DITGBCVWNRXW89',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'TIFFHSGVJIJE90',
    deliveryMethod: 'RTMP',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'QNTFACQJUMVX91',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'RSWFSGHSJUGK92',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'NBAPPROUXTDF93',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'EENHRPGQHEQB94',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'JFFNMFPPCYQX95',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'SOERPWIWHUVN96',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'WWESRFPLTQSJ97',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'BRCIGNQSKTKI98',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'PDFULSIJLRLG99',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'BLUDPSDMUFA100',
    deliveryMethod: 'Web',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'SRXOFIEOGEQ101',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'QVEJNBSOPYB102',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'AIWUINOUVRL103',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'LCJJDRYHNKQ104',
    deliveryMethod: 'Web',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'BPGNGJENKKK105',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'GOIFWQOVSMI106',
    deliveryMethod: 'RTMP',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'CMJCSWSXFPR107',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'FLMEVRIHEBI108',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'NSLNTFPRRKU109',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'UNCICRVPOYG110',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'QILHQJFWBEO111',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'VXWVWGNIHRT112',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'FXDMMJRJOUO113',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'FXEISMAOMVN114',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'UOMABWXNFSV115',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'HSIAUPSRRLH116',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'DBLNCCPDVGR117',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'DHEAROFXPKP118',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'QPYEXYVGLRF119',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'TFWORXRDPOU120',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'DPSLSKWOKHR121',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'GXBWUHXVLFP122',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'CICSAQYLWSC123',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'NXDTNGVNNNT124',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'JVHQACDNGTS125',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'CDUKONPMNPK126',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'KDDPGAMNQKB127',
    deliveryMethod: 'RTMP',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'SIHRWJYDXPX128',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'FEXGHMXJSHB129',
    deliveryMethod: 'Web',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'YBLIKXPJHLB130',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'HPRFXXSLABV131',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'SDEJGLVRNVG132',
    deliveryMethod: 'RTMP',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'WFGVWBNEIEL133',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'CXMUXOTSWSH134',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'UDAIMODVQUP135',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'LOAWWFXHPFM136',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'FUHHWNPTYCP137',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-1.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'TLBGQCCXPNK138',
    deliveryMethod: 'Web',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'PSSIRIUWFFM139',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'OFTISBOWGFK140',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'QQCTBIWBPFK141',
    deliveryMethod: 'RTMP',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Default',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'RKFSMTQNDOC142',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'WLGOPXOUDCR143',
    deliveryMethod: 'RTMP',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use all edge locations (best performance)',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'XTVHNKKMSTO144',
    deliveryMethod: 'RTMP',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'IKGKHROEVJN145',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'VPIVRREVEWK146',
    deliveryMethod: 'Web',
    domainName: 'abcdef01234567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-2.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Custom',
    tags: {
      department: ['marketing']
    }
  }, {
    id: 'JFCXUWKUJTS147',
    deliveryMethod: 'RTMP',
    domainName: '021345abcdef6789.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Deployed',
    state: 'Activated',
    priceClass: 'Use only US, Canada, Europe, and Asia',
    logging: 'on',
    sslCertificate: 'Custom',
    tags: {
      environment: ['development'],
      department: ['support']
    }
  }, {
    id: 'QTWOAEMDEUJ148',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-4.s3.amazon',
    status: 'Pending',
    state: 'Activated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }, {
    id: 'MDLLRSVIDWB149',
    deliveryMethod: 'Web',
    domainName: '1234abcdefg567890.cloudfront.net',
    origin: 'AWS-UI-BUCKET-3.s3.amazon',
    status: 'Pending',
    state: 'Deactivated',
    priceClass: 'Use only US, Canada, and Europe',
    logging: 'off',
    sslCertificate: 'Default',
    tags: {
      environment: ['production'],
      department: ['support']
    }
  }]
};
const allFeatureStubData = {
  pageSize: 7,
  results: [{
    customHtmlCellData: 'data-0',
    linkData: 'Data-0',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-0',
    sortableData: 'F-0',
    uniqueKey: 'SD-0',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-0',
          lastName: 'Kynon-0'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-1',
    changeable: false,
    linkData: 'Data-1',
    elected: true,
    name: 'Williamtrue',
    buttonsData: [],
    hoverData: 'hoverData-1',
    sortableData: 'F-1',
    uniqueKey: 'SD-1',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-1',
          lastName: 'Kynon-1'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-2',
    linkData: 'Data-2',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-2',
    sortableData: 'F-2',
    uniqueKey: 'SD-2',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-2',
          lastName: 'Kynon-2'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-3',
    linkData: 'Data-3',
    elected: true,
    name: 'Williamtrue',
    buttonsData: [],
    hoverData: 'hoverData-3',
    sortableData: 'F-3',
    uniqueKey: 'SD-3',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-3',
          lastName: 'Kynon-3'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-4',
    linkData: 'Data-4',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-4',
    sortableData: 'F-4',
    uniqueKey: 'SD-4',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-4',
          lastName: 'Kynon-4'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-5',
    linkData: 'Data-5',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-5',
    sortableData: 'F-5',
    uniqueKey: 'SD-5',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-5',
          lastName: 'Kynon-5'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-6',
    linkData: 'Data-6',
    elected: true,
    name: 'Williamtrue',
    buttonsData: [],
    hoverData: 'hoverData-6',
    sortableData: 'F-6',
    uniqueKey: 'SD-6',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-6',
          lastName: 'Kynon-6'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-7',
    linkData: 'Data-7',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-7',
    sortableData: 'F-7',
    uniqueKey: 'SD-7',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-7',
          lastName: 'Kynon-7'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-8',
    linkData: 'Data-8',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-8',
    sortableData: 'F-8',
    uniqueKey: 'SD-8',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-8',
          lastName: 'Kynon-8'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-9',
    linkData: 'Data-9',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-9',
    sortableData: 'F-9',
    uniqueKey: 'SD-9',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-9',
          lastName: 'Kynon-9'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-10',
    linkData: 'Data-10',
    elected: true,
    name: 'Williamtrue',
    buttonsData: [],
    hoverData: 'hoverData-10',
    sortableData: 'F-10',
    uniqueKey: 'SD-10',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-10',
          lastName: 'Kynon-10'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-11',
    linkData: 'Data-11',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-11',
    sortableData: 'F-11',
    uniqueKey: 'SD-11',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-11',
          lastName: 'Kynon-11'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-12',
    linkData: 'Data-12',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-12',
    sortableData: 'F-12',
    uniqueKey: 'SD-12',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-12',
          lastName: 'Kynon-12'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-13',
    linkData: 'Data-13',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-13',
    sortableData: 'F-13',
    uniqueKey: 'SD-13',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-13',
          lastName: 'Kynon-13'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-14',
    linkData: 'Data-14',
    elected: true,
    name: 'Williamtrue',
    buttonsData: [],
    hoverData: 'hoverData-14',
    sortableData: 'F-14',
    uniqueKey: 'SD-14',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-14',
          lastName: 'Kynon-14'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-15',
    linkData: 'Data-15',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-15',
    sortableData: 'F-15',
    uniqueKey: 'SD-15',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-15',
          lastName: 'Kynon-15'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-16',
    linkData: 'Data-16',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-16',
    sortableData: 'F-16',
    uniqueKey: 'SD-16',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-16',
          lastName: 'Kynon-16'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-17',
    linkData: 'Data-17',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-17',
    sortableData: 'F-17',
    uniqueKey: 'SD-17',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-17',
          lastName: 'Kynon-17'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-18',
    linkData: 'Data-18',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-18',
    sortableData: 'F-18',
    uniqueKey: 'SD-18',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-18',
          lastName: 'Kynon-18'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-19',
    linkData: 'Data-19',
    elected: false,
    name: 'Williamfalse',
    buttonsData: [],
    hoverData: 'hoverData-19',
    sortableData: 'F-19',
    uniqueKey: 'SD-19',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-19',
          lastName: 'Kynon-19'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-20',
    linkData: 'Data-20',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-20',
    sortableData: 'F-20',
    uniqueKey: 'SD-20',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-20',
          lastName: 'Kynon-20'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-21',
    linkData: 'Data-21',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-21',
    sortableData: 'F-21',
    uniqueKey: 'SD-21',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-21',
          lastName: 'Kynon-21'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-22',
    linkData: 'Data-22',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-22',
    sortableData: 'F-22',
    uniqueKey: 'SD-22',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-22',
          lastName: 'Kynon-22'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-23',
    linkData: 'Data-23',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-23',
    sortableData: 'F-23',
    uniqueKey: 'SD-23',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-23',
          lastName: 'Kynon-23'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-24',
    linkData: 'Data-24',
    elected: true,
    name: 'Williamtrue',
    buttonsData: [],
    hoverData: 'hoverData-24',
    sortableData: 'F-24',
    uniqueKey: 'SD-24',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-24',
          lastName: 'Kynon-24'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-25',
    linkData: 'Data-25',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-25',
    sortableData: 'F-25',
    uniqueKey: 'SD-25',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-25',
          lastName: 'Kynon-25'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-26',
    linkData: 'Data-26',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-26',
    sortableData: 'F-26',
    uniqueKey: 'SD-26',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-26',
          lastName: 'Kynon-26'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-27',
    linkData: 'Data-27',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-27',
    sortableData: 'F-27',
    uniqueKey: 'SD-27',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-27',
          lastName: 'Kynon-27'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-28',
    linkData: 'Data-28',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-28',
    sortableData: 'F-28',
    uniqueKey: 'SD-28',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-28',
          lastName: 'Kynon-28'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-29',
    linkData: 'Data-29',
    elected: false,
    name: 'Williamfalse',
    buttonsData: [],
    hoverData: 'hoverData-29',
    sortableData: 'F-29',
    uniqueKey: 'SD-29',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-29',
          lastName: 'Kynon-29'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-30',
    linkData: 'Data-30',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-30',
    sortableData: 'F-30',
    uniqueKey: 'SD-30',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-30',
          lastName: 'Kynon-30'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-31',
    linkData: 'Data-31',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-31',
    sortableData: 'F-31',
    uniqueKey: 'SD-31',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-31',
          lastName: 'Kynon-31'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-32',
    linkData: 'Data-32',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-32',
    sortableData: 'F-32',
    uniqueKey: 'SD-32',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-32',
          lastName: 'Kynon-32'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-33',
    linkData: 'Data-33',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-33',
    sortableData: 'F-33',
    uniqueKey: 'SD-33',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-33',
          lastName: 'Kynon-33'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-34',
    linkData: 'Data-34',
    elected: true,
    name: 'Williamtrue',
    buttonsData: [],
    hoverData: 'hoverData-34',
    sortableData: 'F-34',
    uniqueKey: 'SD-34',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-34',
          lastName: 'Kynon-34'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-35',
    linkData: 'Data-35',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-35',
    sortableData: 'F-35',
    uniqueKey: 'SD-35',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-35',
          lastName: 'Kynon-35'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-36',
    linkData: 'Data-36',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-36',
    sortableData: 'F-36',
    uniqueKey: 'SD-36',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-36',
          lastName: 'Kynon-36'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-37',
    linkData: 'Data-37',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-37',
    sortableData: 'F-37',
    uniqueKey: 'SD-37',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-37',
          lastName: 'Kynon-37'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-38',
    linkData: 'Data-38',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-38',
    sortableData: 'F-38',
    uniqueKey: 'SD-38',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-38',
          lastName: 'Kynon-38'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-39',
    linkData: 'Data-39',
    elected: false,
    name: 'Williamfalse',
    buttonsData: [],
    hoverData: 'hoverData-39',
    sortableData: 'F-39',
    uniqueKey: 'SD-39',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-39',
          lastName: 'Kynon-39'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-40',
    linkData: 'Data-40',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-40',
    sortableData: 'F-40',
    uniqueKey: 'SD-40',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-40',
          lastName: 'Kynon-40'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-41',
    linkData: 'Data-41',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-41',
    sortableData: 'F-41',
    uniqueKey: 'SD-41',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-41',
          lastName: 'Kynon-41'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-42',
    linkData: 'Data-42',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-42',
    sortableData: 'F-42',
    uniqueKey: 'SD-42',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-42',
          lastName: 'Kynon-42'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-43',
    linkData: 'Data-43',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-43',
    sortableData: 'F-43',
    uniqueKey: 'SD-43',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-43',
          lastName: 'Kynon-43'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-44',
    linkData: 'Data-44',
    elected: true,
    name: 'Williamtrue',
    buttonsData: [],
    hoverData: 'hoverData-44',
    sortableData: 'F-44',
    uniqueKey: 'SD-44',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-44',
          lastName: 'Kynon-44'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-45',
    linkData: 'Data-45',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-45',
    sortableData: 'F-45',
    uniqueKey: 'SD-45',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-45',
          lastName: 'Kynon-45'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-46',
    linkData: 'Data-46',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-46',
    sortableData: 'F-46',
    uniqueKey: 'SD-46',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-46',
          lastName: 'Kynon-46'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-47',
    linkData: 'Data-47',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-47',
    sortableData: 'F-47',
    uniqueKey: 'SD-47',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-47',
          lastName: 'Kynon-47'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-48',
    linkData: 'Data-48',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-48',
    sortableData: 'F-48',
    uniqueKey: 'SD-48',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-48',
          lastName: 'Kynon-48'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-49',
    linkData: 'Data-49',
    elected: false,
    name: 'Williamfalse',
    buttonsData: [],
    hoverData: 'hoverData-49',
    sortableData: 'F-49',
    uniqueKey: 'SD-49',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-49',
          lastName: 'Kynon-49'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-50',
    linkData: 'Data-50',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-50',
    sortableData: 'F-50',
    uniqueKey: 'SD-50',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-50',
          lastName: 'Kynon-50'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-51',
    linkData: 'Data-51',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-51',
    sortableData: 'F-51',
    uniqueKey: 'SD-51',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-51',
          lastName: 'Kynon-51'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-52',
    linkData: 'Data-52',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-52',
    sortableData: 'F-52',
    uniqueKey: 'SD-52',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-52',
          lastName: 'Kynon-52'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-53',
    linkData: 'Data-53',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-53',
    sortableData: 'F-53',
    uniqueKey: 'SD-53',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-53',
          lastName: 'Kynon-53'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-54',
    linkData: 'Data-54',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-54',
    sortableData: 'F-54',
    uniqueKey: 'SD-54',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-54',
          lastName: 'Kynon-54'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-55',
    linkData: 'Data-55',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-55',
    sortableData: 'F-55',
    uniqueKey: 'SD-55',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-55',
          lastName: 'Kynon-55'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-56',
    linkData: 'Data-56',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-56',
    sortableData: 'F-56',
    uniqueKey: 'SD-56',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-56',
          lastName: 'Kynon-56'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-57',
    linkData: 'Data-57',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-57',
    sortableData: 'F-57',
    uniqueKey: 'SD-57',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-57',
          lastName: 'Kynon-57'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-58',
    linkData: 'Data-58',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-58',
    sortableData: 'F-58',
    uniqueKey: 'SD-58',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-58',
          lastName: 'Kynon-58'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-59',
    linkData: 'Data-59',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-59',
    sortableData: 'F-59',
    uniqueKey: 'SD-59',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-59',
          lastName: 'Kynon-59'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-60',
    linkData: 'Data-60',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-60',
    sortableData: 'F-60',
    uniqueKey: 'SD-60',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-60',
          lastName: 'Kynon-60'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-61',
    linkData: 'Data-61',
    elected: false,
    name: 'Williamfalse',
    buttonsData: [],
    hoverData: 'hoverData-61',
    sortableData: 'F-61',
    uniqueKey: 'SD-61',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-61',
          lastName: 'Kynon-61'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-62',
    linkData: 'Data-62',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-62',
    sortableData: 'F-62',
    uniqueKey: 'SD-62',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-62',
          lastName: 'Kynon-62'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-63',
    linkData: 'Data-63',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-63',
    sortableData: 'F-63',
    uniqueKey: 'SD-63',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-63',
          lastName: 'Kynon-63'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-64',
    linkData: 'Data-64',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-64',
    sortableData: 'F-64',
    uniqueKey: 'SD-64',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-64',
          lastName: 'Kynon-64'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-65',
    linkData: 'Data-65',
    elected: false,
    name: 'Williamfalse',
    buttonsData: [],
    hoverData: 'hoverData-65',
    sortableData: 'F-65',
    uniqueKey: 'SD-65',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-65',
          lastName: 'Kynon-65'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-66',
    linkData: 'Data-66',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-66',
    sortableData: 'F-66',
    uniqueKey: 'SD-66',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-66',
          lastName: 'Kynon-66'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-67',
    linkData: 'Data-67',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-67',
    sortableData: 'F-67',
    uniqueKey: 'SD-67',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-67',
          lastName: 'Kynon-67'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-68',
    linkData: 'Data-68',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-68',
    sortableData: 'F-68',
    uniqueKey: 'SD-68',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-68',
          lastName: 'Kynon-68'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-69',
    linkData: 'Data-69',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-69',
    sortableData: 'F-69',
    uniqueKey: 'SD-69',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-69',
          lastName: 'Kynon-69'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-70',
    linkData: 'Data-70',
    elected: true,
    name: 'Williamtrue',
    buttonsData: [],
    hoverData: 'hoverData-70',
    sortableData: 'F-70',
    uniqueKey: 'SD-70',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-70',
          lastName: 'Kynon-70'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-71',
    linkData: 'Data-71',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-71',
    sortableData: 'F-71',
    uniqueKey: 'SD-71',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-71',
          lastName: 'Kynon-71'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-72',
    linkData: 'Data-72',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-72',
    sortableData: 'F-72',
    uniqueKey: 'SD-72',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-72',
          lastName: 'Kynon-72'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-73',
    linkData: 'Data-73',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-73',
    sortableData: 'F-73',
    uniqueKey: 'SD-73',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-73',
          lastName: 'Kynon-73'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-74',
    linkData: 'Data-74',
    elected: true,
    name: 'Williamtrue',
    buttonsData: [],
    hoverData: 'hoverData-74',
    sortableData: 'F-74',
    uniqueKey: 'SD-74',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-74',
          lastName: 'Kynon-74'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-75',
    linkData: 'Data-75',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-75',
    sortableData: 'F-75',
    uniqueKey: 'SD-75',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-75',
          lastName: 'Kynon-75'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-76',
    linkData: 'Data-76',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-76',
    sortableData: 'F-76',
    uniqueKey: 'SD-76',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-76',
          lastName: 'Kynon-76'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-77',
    linkData: 'Data-77',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-77',
    sortableData: 'F-77',
    uniqueKey: 'SD-77',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-77',
          lastName: 'Kynon-77'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-78',
    linkData: 'Data-78',
    elected: true,
    name: 'Williamtrue',
    buttonsData: [],
    hoverData: 'hoverData-78',
    sortableData: 'F-78',
    uniqueKey: 'SD-78',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-78',
          lastName: 'Kynon-78'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-79',
    linkData: 'Data-79',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-79',
    sortableData: 'F-79',
    uniqueKey: 'SD-79',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-79',
          lastName: 'Kynon-79'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-80',
    linkData: 'Data-80',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-80',
    sortableData: 'F-80',
    uniqueKey: 'SD-80',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-80',
          lastName: 'Kynon-80'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-81',
    linkData: 'Data-81',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-81',
    sortableData: 'F-81',
    uniqueKey: 'SD-81',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-81',
          lastName: 'Kynon-81'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-82',
    linkData: 'Data-82',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-82',
    sortableData: 'F-82',
    uniqueKey: 'SD-82',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-82',
          lastName: 'Kynon-82'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-83',
    linkData: 'Data-83',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-83',
    sortableData: 'F-83',
    uniqueKey: 'SD-83',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-83',
          lastName: 'Kynon-83'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-84',
    linkData: 'Data-84',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-84',
    sortableData: 'F-84',
    uniqueKey: 'SD-84',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-84',
          lastName: 'Kynon-84'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-85',
    linkData: 'Data-85',
    elected: false,
    name: 'Williamfalse',
    buttonsData: [],
    hoverData: 'hoverData-85',
    sortableData: 'F-85',
    uniqueKey: 'SD-85',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-85',
          lastName: 'Kynon-85'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-86',
    linkData: 'Data-86',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-86',
    sortableData: 'F-86',
    uniqueKey: 'SD-86',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-86',
          lastName: 'Kynon-86'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-87',
    linkData: 'Data-87',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-87',
    sortableData: 'F-87',
    uniqueKey: 'SD-87',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-87',
          lastName: 'Kynon-87'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-88',
    linkData: 'Data-88',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-88',
    sortableData: 'F-88',
    uniqueKey: 'SD-88',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-88',
          lastName: 'Kynon-88'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-89',
    linkData: 'Data-89',
    elected: false,
    name: 'Williamfalse',
    buttonsData: [],
    hoverData: 'hoverData-89',
    sortableData: 'F-89',
    uniqueKey: 'SD-89',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-89',
          lastName: 'Kynon-89'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-90',
    linkData: 'Data-90',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-90',
    sortableData: 'F-90',
    uniqueKey: 'SD-90',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-90',
          lastName: 'Kynon-90'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-91',
    linkData: 'Data-91',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-91',
    sortableData: 'F-91',
    uniqueKey: 'SD-91',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-91',
          lastName: 'Kynon-91'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-92',
    linkData: 'Data-92',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-92',
    sortableData: 'F-92',
    uniqueKey: 'SD-92',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-92',
          lastName: 'Kynon-92'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-93',
    linkData: 'Data-93',
    elected: false,
    name: 'Williamfalse',
    buttonsData: [],
    hoverData: 'hoverData-93',
    sortableData: 'F-93',
    uniqueKey: 'SD-93',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-93',
          lastName: 'Kynon-93'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-94',
    linkData: 'Data-94',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-94',
    sortableData: 'F-94',
    uniqueKey: 'SD-94',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-94',
          lastName: 'Kynon-94'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-95',
    linkData: 'Data-95',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-95',
    sortableData: 'F-95',
    uniqueKey: 'SD-95',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-95',
          lastName: 'Kynon-95'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-96',
    linkData: 'Data-96',
    elected: true,
    name: 'Williamtrue',
    buttonsData: [],
    hoverData: 'hoverData-96',
    sortableData: 'F-96',
    uniqueKey: 'SD-96',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-96',
          lastName: 'Kynon-96'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-97',
    linkData: 'Data-97',
    elected: false,
    name: 'Williamfalse',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-97',
    sortableData: 'F-97',
    uniqueKey: 'SD-97',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-97',
          lastName: 'Kynon-97'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-98',
    linkData: 'Data-98',
    elected: true,
    name: 'Williamtrue',
    buttonsData: ['Merchant ID'],
    hoverData: 'hoverData-98',
    sortableData: 'F-98',
    uniqueKey: 'SD-98',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-98',
          lastName: 'Kynon-98'
        }
      }
    }
  }, {
    customHtmlCellData: 'data-99',
    linkData: 'Data-99',
    elected: false,
    name: 'Williamfalse',
    buttonsData: [],
    hoverData: 'hoverData-99',
    sortableData: 'F-99',
    uniqueKey: 'SD-99',
    complexSortableData: {
      level1: {
        level2: {
          firstName: 'Dave-99',
          lastName: 'Kynon-99'
        }
      }
    }
  }]
};
const allData = allFeatureStubData.results;
const server = {
  getData(request) {
    const results = executeQuery(request);
    if (isDoingGrouping(request.rowGroupCols, request.groupKeys)) {
      results.forEach(row => {
        if (!row[request.primaryKeyField]) row[request.primaryKeyField] = `${row.name || row.elected}`;
      });
    }
    const pageSize = request.endRow - request.startRow;
    request.startRow = request.startRow || 0;
    const page = Math.floor(request.startRow / pageSize);
    return Promise.resolve({
      results,
      pageSize,
      page: page || 0,
      filteredResultsSize: executeQueryWithoutGroup(request).length,
      totalResultsSize: allData.length,
      lastRowIndex: getLastRowIndex(request, results)
    });
  }
};
function buildSql(request) {
  return selectSql(request) + ' FROM ?' + whereSql(request) + groupBySql(request) + orderBySql(request) + limitSql(request);
}
function buildSqlWithoutGroup(request) {
  return selectSql(request) + ' FROM ?' + whereSql(request);
}
function executeQueryWithoutGroup(request) {
  const sql = buildSqlWithoutGroup(request);
  const result = alasql(sql, [allData]);
  return result;
}
function executeQuery(request) {
  const sql = buildSql(request);
  const result = alasql(sql, [allData]);
  return result;
}
function selectSql(request) {
  const rowGroupCols = request.rowGroupCols;
  const valueCols = request.valueCols;
  const groupKeys = request.groupKeys;
  if (isDoingGrouping(rowGroupCols, groupKeys)) {
    const rowGroupCol = rowGroupCols[groupKeys.length];
    const colsToSelect = [rowGroupCol.id];
    valueCols.forEach(valueCol => {
      colsToSelect.push(valueCol.aggFunc + '(' + valueCol.id + ') AS ' + valueCol.id);
    });
    return 'SELECT ' + colsToSelect.join(', ');
  }
  return 'SELECT *';
}
function whereSql(request) {
  const rowGroups = request.rowGroupCols;
  const groupKeys = request.groupKeys;
  const whereParts = [];
  const customSearch = request.customSearch;
  const customFilter = request.customFilter;
  const orParts = [];
  let query = '';
  let whereStringApplied = false;
  const filterModel = request.filterModel;
  if (filterModel) {
    Object.keys(filterModel).forEach(columnKey => {
      const filter = filterModel[columnKey];
      if (filter.filterType === 'set') {
        whereParts.push(columnKey + " IN ('" + filter.values.join("', '") + "')");
        return;
      }
      console.log('unsupported filter type: ' + filter.filterType);
    });
  }
  if (groupKeys) {
    groupKeys.forEach((key, i) => {
      const value = typeof key === 'string' ? "'" + key + "'" : key;
      whereParts.push(rowGroups[i].id + ' = ' + value);
    });
  }
  if (whereParts.length > 0) {
    whereStringApplied = true;
    query = ' WHERE ' + whereParts.join(' AND ');
  }
  if (customSearch.searchTerm) {
    if (customSearch.searchOption) {
      orParts.push(`${customSearch.searchOption} Like '%${customSearch.searchTerm}%'`);
    } else {
      Object.keys(allData[0]).forEach(colName => {
        orParts.push(colName + ' Like ' + `'%${customSearch.searchTerm}%'`);
      });
    }
  }
  if (orParts.length > 0) {
    if (!whereStringApplied) query = ' WHERE 1 ';
    query += ' And (';
    query += orParts.join(' OR ');
    query += ')';
  }
  if (customFilter.length) {
    if (!whereStringApplied) query = ' WHERE 1 ';
    customFilter.forEach(filter => {
      if (filter === 'only-elected') {
        query += ' And elected = true';
      } else if (filter === 'elected-false') {
        query += ' And elected = false';
      }
    });
  }
  return query;
}
function groupBySql(request) {
  const rowGroupCols = request.rowGroupCols;
  const groupKeys = request.groupKeys;
  if (isDoingGrouping(rowGroupCols, groupKeys)) {
    const rowGroupCol = rowGroupCols[groupKeys.length];
    return ' GROUP BY ' + rowGroupCol.id;
  }
  return '';
}
function orderBySql(request) {
  const sortModel = request.sortModel;
  if (sortModel.length === 0) return '';
  const sorts = sortModel.map(s => s.colId + ' ' + s.sort.toUpperCase());
  return ' ORDER BY ' + sorts.join(', ');
}
function limitSql(request) {
  if (request.endRow === undefined || request.startRow === undefined) {
    return '';
  }
  const blockSize = request.endRow - request.startRow;
  return ' LIMIT ' + (blockSize + 1) + ' OFFSET ' + request.startRow;
}
function isDoingGrouping(rowGroupCols, groupKeys) {
  return rowGroupCols.length > groupKeys.length;
}
function getLastRowIndex(request, results) {
  if (!results || results.length === 0) {
    return 0;
  }
  if (request.endRow === undefined || request.startRow === undefined) {
    return results.length;
  }
  const currentLastRow = request.startRow + results.length;
  return currentLastRow <= request.endRow ? currentLastRow : -1;
}
const fetchFullStoreData = () => Promise.resolve(allFeatureStubData);
export { server, fetchFullStoreData, allFeatureStubData, allFeatureStubData2 };
//# sourceMappingURL=fake-server.js.map