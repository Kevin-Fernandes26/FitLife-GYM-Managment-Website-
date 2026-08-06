package com.study.fitlife.services.impl;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.study.fitlife.services.FileService;

@Service
public class FileServiceImpl implements FileService {

    @Override
    public String uploadFile(MultipartFile file) {

        return file.getOriginalFilename();

    }

}